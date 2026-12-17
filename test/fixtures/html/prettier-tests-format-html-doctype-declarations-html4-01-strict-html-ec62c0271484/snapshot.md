## tokenizes: tokens

```
doctype[0,92|10,14|23,48|53,90] text[92,93] open[93,99|94,98] text[99,102] open[102,108|103,107] text[108,113] open[113,120|114,119] text[120,145] close[145,153|147,152] text[153,158] attr[164,171|173,178|172,173|178,179]" open[158,182|159,163|180,181]/ text[182,185] close[185,192|187,191] text[192,195] open[195,201|196,200] text[201,206] open[206,209|207,208] text[209,235] close[235,239|237,238] text[239,242] close[242,249|244,248] text[249,250] close[250,257|252,256] text[257,258] end=258
```

## parses: tree

```
Document[0,258]
  childNodes[0]: Doctype[0,92] name="html" publicId[23,48] systemId[53,90]
  childNodes[1]: Element[93,258] name="html" name[94,98] content[99,258] startTag[93,99]
    childNodes[0]: Element[102,185] name="head" name[103,107] content[108,185] startTag[102,108]
      childNodes[0]: Text[108,113] value="\n    "
      childNodes[1]: Element[113,153] name="title" name[114,119] content[120,145] startTag[113,120] endTag[145,153]
        childNodes: Text[120,145] value="An HTML standard template"
      childNodes[2]: Text[153,158] value="\n    "
      childNodes[3]: Element[158,182] name="meta" selfClosing name[159,163] content[182,182] startTag[158,182]
        attributes: Attribute[164,179] name="charset" value="utf-8" name[164,171] value[173,178]
      childNodes[4]: Text[182,185] value="\n  "
    childNodes[1]: Text[192,195] value="\n  "
    childNodes[2]: Element[195,258] name="body" name[196,200] content[201,258] startTag[195,201]
      childNodes[0]: Text[201,206] value="\n    "
      childNodes[1]: Element[206,239] name="p" name[207,208] content[209,235] startTag[206,209] endTag[235,239]
        childNodes: Text[209,235] value="… Your HTML content here …"
      childNodes[2]: Text[239,258] value="\n  \n\n"
```

## parses: errors

```
warning[0,92]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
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
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01//EN"
  "http://www.w3.org/TR/html4/strict.dtd"><head><title>An HTML standard template</title><meta charset=utf-8></head><body>
    <p>… Your HTML content here …</p>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN"
  "http://www.w3.org/TR/html4/strict.dtd">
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
