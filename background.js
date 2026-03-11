// check for a zoom "status=success" redirect and close the tab

var regex = /^https?:\/\/(\w+\.)*zoom\.us\/.*(?:status=|#)success$/

function closeZoomTab(tabId, changeInfo, tab) {
    if (changeInfo.url) {
        if (regex.test(changeInfo.url)) {
            browser.tabs.remove(tabId);
        }
    }
}

browser.tabs.onUpdated.addListener(closeZoomTab);
