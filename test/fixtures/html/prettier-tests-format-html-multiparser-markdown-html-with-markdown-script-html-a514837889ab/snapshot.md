## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,44] attr[52,56|58,71|57,58|71,72]" open[44,73|45,51] text[73,130] close[130,139|132,138] text[139,140] close[140,147|142,146] text[147,148] open[148,154|149,153] close[154,161|156,160] text[161,162] close[162,169|164,168] text[169,171] end=171
```

## parses: tree

```
Document[0,171]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,171] name="html" name[17,21] content[32,171] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,140] name="head" name[34,38] content[39,140] startTag[33,39]
      childNodes[0]: Text[39,44] value="\n    "
      childNodes[1]: Element[44,139] name="script" name[45,51] content[73,130] startTag[44,73] endTag[130,139]
        attributes: Attribute[52,72] name="type" value="text/markdown" name[52,56] value[58,71]
        childNodes: Text[73,130] value="\n        # hello\n        + **foo**\n        + __bar__\n    "
      childNodes[2]: Text[139,140] value="\n"
    childNodes[1]: Text[147,148] value="\n"
    childNodes[2]: Element[148,171] name="body" name[149,153] content[154,171] startTag[148,154]
      childNodes: Text[161,171] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
    <script type="text/markdown">
        # hello
        + **foo**
        + __bar__
    </script>
</head>
<body></body>
</html>


```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><script type=text/markdown>
        # hello
        + **foo**
        + __bar__
    </script></head><body>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
    <script type="text/markdown">
        # hello
        + **foo**
        + __bar__
    </script>
</head>
<body></body>
</html>


```
