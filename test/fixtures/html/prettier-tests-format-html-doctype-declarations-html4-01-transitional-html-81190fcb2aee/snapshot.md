## tokenizes: tokens

```
doctype[0,104|10,14|23,61|66,102] text[104,105] open[105,111|106,110] text[111,114] open[114,120|115,119] text[120,125] open[125,132|126,131] text[132,157] close[157,165|159,164] text[165,170] attr[176,183|185,190|184,185|190,191]" open[170,194|171,175|192,193]/ text[194,197] close[197,204|199,203] text[204,207] open[207,213|208,212] text[213,218] open[218,221|219,220] text[221,247] close[247,251|249,250] text[251,254] close[254,261|256,260] text[261,262] close[262,269|264,268] text[269,270] end=270
```

## parses: tree

```
Document[0,270]
  childNodes[0]: Doctype[0,104] name="html" publicId[23,61] systemId[66,102]
  childNodes[1]: Element[105,270] name="html" name[106,110] content[111,270] startTag[105,111]
    childNodes[0]: Element[114,197] name="head" name[115,119] content[120,197] startTag[114,120]
      childNodes[0]: Text[120,125] value="\n    "
      childNodes[1]: Element[125,165] name="title" name[126,131] content[132,157] startTag[125,132] endTag[157,165]
        childNodes: Text[132,157] value="An HTML standard template"
      childNodes[2]: Text[165,170] value="\n    "
      childNodes[3]: Element[170,194] name="meta" selfClosing name[171,175] content[194,194] startTag[170,194]
        attributes: Attribute[176,191] name="charset" value="utf-8" name[176,183] value[185,190]
      childNodes[4]: Text[194,197] value="\n  "
    childNodes[1]: Text[204,207] value="\n  "
    childNodes[2]: Element[207,270] name="body" name[208,212] content[213,270] startTag[207,213]
      childNodes[0]: Text[213,218] value="\n    "
      childNodes[1]: Element[218,251] name="p" name[219,220] content[221,247] startTag[218,221] endTag[247,251]
        childNodes: Text[221,247] value="… Your HTML content here …"
      childNodes[2]: Text[251,270] value="\n  \n\n"
```

## parses: errors

```
warning[0,104]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">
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
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
  "http://www.w3.org/TR/html4/loose.dtd"><head><title>An HTML standard template</title><meta charset=utf-8></head><body>
    <p>… Your HTML content here …</p>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN"
  "http://www.w3.org/TR/html4/loose.dtd">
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
