## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,44] attr[52,56|58,73|57,58|73,74]" open[44,75|45,51] text[75,105] close[105,114|107,113] text[114,115] close[115,122|117,121] text[122,123] open[123,129|124,128] close[129,136|131,135] text[136,137] close[137,144|139,143] text[144,146] end=146
```

## parses: tree

```
Document[0,146]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,146] name="html" name[17,21] content[32,146] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,115] name="head" name[34,38] content[39,115] startTag[33,39]
      childNodes[0]: Text[39,44] value="\n    "
      childNodes[1]: Element[44,114] name="script" name[45,51] content[75,105] startTag[44,75] endTag[105,114]
        attributes: Attribute[52,74] name="type" value="text/javascript" name[52,56] value[58,73]
        childNodes: Text[75,105] value="\n    hello( 'world'\n    )\n    "
      childNodes[2]: Text[114,115] value="\n"
    childNodes[1]: Text[122,123] value="\n"
    childNodes[2]: Element[123,146] name="body" name[124,128] content[129,146] startTag[123,129]
      childNodes: Text[136,146] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
    <script type="text/javascript">
    hello( 'world'
    )
    </script>
</head>
<body></body>
</html>


```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><script type=text/javascript>
    hello( 'world'
    )
    </script></head><body>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
    <script type="text/javascript">
    hello( 'world'
    )
    </script>
</head>
<body></body>
</html>


```
