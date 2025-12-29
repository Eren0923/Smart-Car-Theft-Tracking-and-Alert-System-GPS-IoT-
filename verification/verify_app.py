from playwright.sync_api import sync_playwright

def verify_app():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            # Navigate to the app
            page.goto("http://localhost:5174")

            # Wait for content to load
            page.wait_for_selector("h1")

            # Take a screenshot
            page.screenshot(path="verification/app_screenshot.png")
            print("Screenshot taken successfully")

            # Verify Title
            title = page.title()
            print(f"Page Title: {title}")

            # Verify Header Content (Profile Name)
            header_text = page.locator("h1").inner_text()
            print(f"Header Name: {header_text}")

            # Verify Level 1 Title
            level_title = page.locator("h3").first.inner_text()
            print(f"First Level: {level_title}")

        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()

if __name__ == "__main__":
    verify_app()
