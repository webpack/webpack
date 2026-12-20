## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] open[36,43|37,42] text[43,68] close[68,76|70,75] text[76,81] attr[87,94|96,101|95,96|101,102]" open[81,105|82,86|103,104]/ text[105,108] close[108,115|110,114] text[115,118] open[118,124|119,123] text[124,129] open[129,132|130,131] text[132,158] close[158,162|160,161] text[162,165] close[165,172|167,171] text[172,173] close[173,180|175,179] text[180,181] end=181
```

## parses: tree

```
Document[0,181]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,181] name="html" name[17,21] content[22,181] startTag[16,22]
    childNodes[0]: Element[25,108] name="head" name[26,30] content[31,108] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,76] name="title" name[37,42] content[43,68] startTag[36,43] endTag[68,76]
        childNodes: Text[43,68] value="An HTML standard template"
      childNodes[2]: Text[76,81] value="\n    "
      childNodes[3]: Element[81,105] name="meta" selfClosing name[82,86] content[105,105] startTag[81,105]
        attributes: Attribute[87,102] name="charset" value="utf-8" name[87,94] value[96,101]
      childNodes[4]: Text[105,108] value="\n  "
    childNodes[1]: Text[115,118] value="\n  "
    childNodes[2]: Element[118,181] name="body" name[119,123] content[124,181] startTag[118,124]
      childNodes[0]: Text[124,129] value="\n    "
      childNodes[1]: Element[129,162] name="p" name[130,131] content[132,158] startTag[129,132] endTag[158,162]
        childNodes: Text[132,158] value="… Your HTML content here …"
      childNodes[2]: Text[162,181] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <head>
    <title>An HTML standard template</title>
    <meta charset="utf-8" />
  </head>
  <body>
    <p>… Your HTML content here …</p>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>An HTML standard template</title><meta charset=utf-8></head><body>
    <p>… Your HTML content here …</p>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
  <head>
    <title>An HTML standard template</title>
    <meta charset="utf-8" />
  </head>
  <body>
    <p>… Your HTML content here …</p>
  </body>
</html>

```
