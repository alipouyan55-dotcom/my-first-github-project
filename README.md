# VEHRAZ | AI & Technology Studio

VEHRAZ is an independent AI and technology studio focused on professional media, strategic content, AI-assisted creative production, and practical digital workflows.

## Websites

- **Live website:** https://alipouyan55-dotcom.github.io/my-first-github-project/
- **Preview website:** https://alipouyan55-dotcom.github.io/my-first-github-project/preview/

The website is bilingual (Persian and English) and is being developed as the public portfolio and service introduction for VEHRAZ.

## Repository contents

- `index.html` — the production website entry point.
- `assets/` — public website images, identity assets, icons, and styles.
- `.github/workflows/vehraz-preview.yml` — the GitHub Pages deployment workflow.

## Deployment model

GitHub Actions publishes a single Pages artifact containing two separately sourced paths:

- The production website at the root is built from the `main` branch.
- The preview website at `/preview/` is built from the branch that triggered the workflow. The currently configured preview-capable branches are `vehraz-site-final-clean` and `vehraz-integrated-preview-2026-12-20`.

The workflow copies only each selected site's `index.html` and `assets/` directory into the public artifact. Repository metadata and unrelated root files are not included in the published site.

Pushes to the configured deployment branches trigger a Pages deployment. The workflow can also be started manually from GitHub Actions. A deployment is not considered verified until its workflow run succeeds and the rendered site is checked.

## Current prototype status

The AI Script Writer shown on the website is a front-end prototype. It is not currently connected to an AI model or production backend.

## Security and privacy

This is a **public repository**. Source code, commit history, and published assets may be viewed or copied by anyone. Do not commit passwords, API keys, access tokens, private client information, confidential company materials, or other sensitive files.

VEHRAZ project work must remain separate from confidential materials belonging to employers or clients. Only assets approved for public use should be added to this repository.

---

# وهراز | استودیوی هوش مصنوعی و فناوری

وهراز یک استودیوی مستقل هوش مصنوعی و فناوری است که بر تولید رسانه حرفه‌ای، محتوای راهبردی، تولید خلاقانه با کمک هوش مصنوعی و گردش‌کارهای دیجیتال کاربردی تمرکز دارد.

## وب‌سایت‌ها

- **وب‌سایت اصلی:** https://alipouyan55-dotcom.github.io/my-first-github-project/
- **نسخه پیش‌نمایش:** https://alipouyan55-dotcom.github.io/my-first-github-project/preview/

وب‌سایت وهراز به دو زبان فارسی و انگلیسی طراحی شده و به‌عنوان پورتفولیو و معرفی خدمات عمومی برند توسعه می‌یابد.

## نکته امنیتی

این مخزن عمومی است؛ بنابراین کدها، تاریخچه تغییرات و فایل‌های منتشرشده آن برای عموم قابل مشاهده و کپی‌کردن هستند. هرگز رمز عبور، کلید API، توکن دسترسی، اطلاعات خصوصی مشتریان یا اسناد محرمانه سازمانی را در این مخزن قرار ندهید.

ابزار نویسنده هوشمند متن که در وب‌سایت نمایش داده شده، فعلاً فقط یک نمونه اولیه رابط کاربری است و هنوز به مدل هوش مصنوعی یا زیرساخت عملیاتی متصل نیست.
