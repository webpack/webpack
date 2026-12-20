## tokenizes: tokens

```
doctype[0,103|10,14|23,57|62,101] text[103,104] open[104,110|105,109] text[110,113] open[113,119|114,118] text[119,124] open[124,131|125,130] text[131,156] close[156,164|158,163] text[164,169] attr[175,182|184,189|183,184|189,190]" open[169,194|170,174|192,193]/ text[194,197] close[197,204|199,203] text[204,207] open[207,213|208,212] text[213,218] open[218,221|219,220] text[221,247] close[247,251|249,250] text[251,254] close[254,261|256,260] text[261,262] close[262,269|264,268] text[269,270] end=270
```

## parses: tree

```
Document[0,270]
  childNodes[0]: Doctype[0,103] name="html" publicId[23,57] systemId[62,101]
  childNodes[1]: Element[104,270] name="html" name[105,109] content[110,270] startTag[104,110]
    childNodes[0]: Element[113,197] name="head" name[114,118] content[119,197] startTag[113,119]
      childNodes[0]: Text[119,124] value="\n    "
      childNodes[1]: Element[124,164] name="title" name[125,130] content[131,156] startTag[124,131] endTag[156,164]
        childNodes: Text[131,156] value="An HTML standard template"
      childNodes[2]: Text[164,169] value="\n    "
      childNodes[3]: Element[169,194] name="meta" selfClosing name[170,174] content[194,194] startTag[169,194]
        attributes: Attribute[175,190] name="charset" value="utf-8" name[175,182] value[184,189]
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
warning[0,103]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN" "http://www.w3.org/TR/html4/frameset.dtd">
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
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN"
  "http://www.w3.org/TR/html4/frameset.dtd"><head><title>An HTML standard template</title><meta charset=utf-8></head><body>
    <p>… Your HTML content here …</p>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Frameset//EN"
  "http://www.w3.org/TR/html4/frameset.dtd">
<html>
  <head>
    <title>An HTML standard template</title>
    <meta charset="utf-8"  />
  </head>
  <body>
    <p>… Your HTML content here …</p>
  </body>
</html>

```
