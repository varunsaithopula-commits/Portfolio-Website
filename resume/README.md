# Resume PDF Location

Place your actual resume PDF file in this folder with the exact filename:

```
public/resume/Varun_Sai_Resume.pdf
```

Once placed here:
- The portfolio's **Download Resume** button automatically detects `/resume/Varun_Sai_Resume.pdf` (HTTP 200 with `application/pdf`) and opens/downloads the actual PDF file.
- Until the PDF file is added here, the portfolio never links to a broken/nonexistent file; instead, clicking **Download Resume** opens an interactive, print-ready Resume Sheet modal containing your verified resume details with a **Print / Save as PDF** action.
