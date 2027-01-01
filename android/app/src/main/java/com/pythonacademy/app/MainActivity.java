package com.pythonacademy.app;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;
import java.util.Locale;

/** Offline WebView shell for the packaged Python Academy course. */
public class MainActivity extends Activity {
    private static final String ASSET_ORIGIN = "appassets.androidplatform.net";
    private static final String ASSET_PREFIX = "/assets/";
    private static final String COURSE_URL = "https://appassets.androidplatform.net/assets/www/index.html";
    private static final String FALLBACK_URL = "file:///android_asset/www/index.html";

    private WebView webView;
    private boolean fallbackAttempted;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT));
        webView.setBackgroundColor(Color.WHITE);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loadAsset(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (ASSET_ORIGIN.equals(uri.getHost())) {
                    return false;
                }

                String scheme = uri.getScheme();
                if ("http".equals(scheme) || "https".equals(scheme)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (ActivityNotFoundException ignored) {
                        // Keep the course open if no browser is installed.
                    }
                    return true;
                }
                return false;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request.isForMainFrame()) {
                    openFallback(view);
                }
            }
        });

        setContentView(webView);
        webView.loadUrl(COURSE_URL);
    }

    private WebResourceResponse loadAsset(Uri uri) {
        if (!ASSET_ORIGIN.equals(uri.getHost())) {
            return null;
        }

        String path = uri.getPath();
        if (path == null || !path.startsWith(ASSET_PREFIX)) {
            return assetNotFound();
        }

        String assetPath = path.substring(ASSET_PREFIX.length());
        if (assetPath.length() == 0 || assetPath.contains("..") || assetPath.startsWith("/")) {
            return assetNotFound();
        }

        try (InputStream input = getAssets().open(assetPath)) {
            ByteArrayOutputStream output = new ByteArrayOutputStream();
            byte[] buffer = new byte[8192];
            int count;
            while ((count = input.read(buffer)) != -1) {
                output.write(buffer, 0, count);
            }

            String mimeType = getMimeType(assetPath);
            String encoding = isTextMimeType(mimeType) ? "UTF-8" : null;
            return new WebResourceResponse(
                    mimeType,
                    encoding,
                    new ByteArrayInputStream(output.toByteArray()));
        } catch (IOException error) {
            return assetNotFound();
        }
    }

    private WebResourceResponse assetNotFound() {
        byte[] body = "Asset not found".getBytes();
        return new WebResourceResponse(
                "text/plain",
                "UTF-8",
                404,
                "Not Found",
                Collections.<String, String>emptyMap(),
                new ByteArrayInputStream(body));
    }

    private String getMimeType(String path) {
        String lower = path.toLowerCase(Locale.ROOT);
        if (lower.endsWith(".html")) return "text/html";
        if (lower.endsWith(".js")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".webmanifest")) return "application/manifest+json";
        if (lower.endsWith(".json")) return "application/json";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".txt")) return "text/plain";
        return "application/octet-stream";
    }

    private boolean isTextMimeType(String mimeType) {
        return mimeType.startsWith("text/")
                || mimeType.contains("javascript")
                || mimeType.contains("json")
                || mimeType.contains("xml");
    }

    private void openFallback(WebView view) {
        if (fallbackAttempted) {
            return;
        }
        fallbackAttempted = true;
        WebSettings settings = view.getSettings();
        settings.setAllowFileAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        view.loadUrl(FALLBACK_URL);
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
