package com.ulmgh.vendor;

import android.app.Dialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Message;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.Bridge;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebChromeClient;
import com.razorpay.Checkout;
import com.razorpay.PaymentData;
import com.razorpay.PaymentResultWithDataListener;

public class MainActivity extends BridgeActivity implements PaymentResultWithDataListener {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(RazorpayPlugin.class);
        super.onCreate(savedInstanceState);

        applyUniversalSystemBarInsets();

        try {
            Checkout.preload(getApplicationContext());
        } catch (Exception ignored) {}

        WebView webView = this.getBridge().getWebView();
        if (webView != null) {
            WebSettings settings = webView.getSettings();
            settings.setJavaScriptEnabled(true);
            settings.setDomStorageEnabled(true);
            settings.setDatabaseEnabled(true);
            settings.setSupportMultipleWindows(true);
            settings.setJavaScriptCanOpenWindowsAutomatically(true);

            CookieManager cookieManager = CookieManager.getInstance();
            cookieManager.setAcceptCookie(true);
            cookieManager.setAcceptThirdPartyCookies(webView, true);

            webView.setWebChromeClient(new RazorpayWebChromeClient(this.getBridge()));
        }
    }

    private void applyUniversalSystemBarInsets() {
        FrameLayout rootView = findViewById(android.R.id.content);
        if (rootView == null) return;

        rootView.setBackgroundColor(Color.WHITE);
        final View statusBarScrim = new View(this);
        statusBarScrim.setBackgroundColor(Color.parseColor("#FF8500"));
        rootView.addView(statusBarScrim, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, Gravity.TOP));

        ViewCompat.setOnApplyWindowInsetsListener(rootView, (v, windowInsets) -> {
            Insets sysBars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
            Insets ime = windowInsets.getInsets(WindowInsetsCompat.Type.ime());
            int bottom = Math.max(sysBars.bottom, ime.bottom);

            ViewGroup.LayoutParams scrimLp = statusBarScrim.getLayoutParams();
            if (scrimLp.height != sysBars.top) {
                scrimLp.height = sysBars.top;
                statusBarScrim.setLayoutParams(scrimLp);
            }

            View contentChild = rootView.getChildCount() > 0 && rootView.getChildAt(0) != statusBarScrim
                ? rootView.getChildAt(0)
                : null;
            if (contentChild != null && contentChild.getLayoutParams() instanceof ViewGroup.MarginLayoutParams) {
                ViewGroup.MarginLayoutParams lp = (ViewGroup.MarginLayoutParams) contentChild.getLayoutParams();
                lp.setMargins(sysBars.left, sysBars.top, sysBars.right, bottom);
                contentChild.setLayoutParams(lp);
            } else {
                v.setPadding(sysBars.left, sysBars.top, sysBars.right, bottom);
            }

            return WindowInsetsCompat.CONSUMED;
        });
    }

    @Override
    public void onPaymentSuccess(String razorpayPaymentId, PaymentData paymentData) {
        RazorpayPlugin plugin = RazorpayPlugin.getInstance();
        if (plugin != null) {
            plugin.handlePaymentSuccess(razorpayPaymentId, paymentData);
        }
    }

    @Override
    public void onPaymentError(int code, String response, PaymentData paymentData) {
        RazorpayPlugin plugin = RazorpayPlugin.getInstance();
        if (plugin != null) {
            plugin.handlePaymentError(code, response, paymentData);
        }
    }

    private class RazorpayWebChromeClient extends BridgeWebChromeClient {
        public RazorpayWebChromeClient(Bridge bridge) {
            super(bridge);
        }

        @Override
        public boolean onCreateWindow(WebView view, boolean isDialog, boolean isUserGesture, Message resultMsg) {
            Dialog dialog = new Dialog(MainActivity.this, android.R.style.Theme_Black_NoTitleBar_Fullscreen);
            WebView popupWebView = new WebView(MainActivity.this);
            popupWebView.setLayoutParams(new ViewGroup.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
            ));

            WebSettings popupSettings = popupWebView.getSettings();
            popupSettings.setJavaScriptEnabled(true);
            popupSettings.setDomStorageEnabled(true);
            popupSettings.setDatabaseEnabled(true);
            popupSettings.setSupportMultipleWindows(true);
            popupSettings.setJavaScriptCanOpenWindowsAutomatically(true);

            CookieManager cookieManager = CookieManager.getInstance();
            cookieManager.setAcceptCookie(true);
            cookieManager.setAcceptThirdPartyCookies(popupWebView, true);

            popupWebView.setWebViewClient(new WebViewClient() {
                @Override
                public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                    Uri uri = request.getUrl();
                    String scheme = uri.getScheme();
                    if (scheme != null && !scheme.equals("http") && !scheme.equals("https")) {
                        try {
                            Intent intent = new Intent(Intent.ACTION_VIEW, uri);
                            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                            startActivity(intent);
                            return true;
                        } catch (ActivityNotFoundException e) {
                            return true;
                        }
                    }
                    return false;
                }
            });

            popupWebView.setWebChromeClient(new WebChromeClient() {
                @Override
                public void onCloseWindow(WebView window) {
                    if (dialog.isShowing()) {
                        dialog.dismiss();
                    }
                    window.destroy();
                }
            });

            dialog.setContentView(popupWebView);
            dialog.show();

            WebView.WebViewTransport transport = (WebView.WebViewTransport) resultMsg.obj;
            transport.setWebView(popupWebView);
            resultMsg.sendToTarget();
            return true;
        }
    }
}
