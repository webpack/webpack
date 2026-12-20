## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,37] close[37,45|39,44] text[45,46] close[46,53|48,52] text[53,54] open[54,57|55,56] text[57,116] close[116,120|118,119] text[120,121] close[121,128|123,127] text[128,129] close[129,136|131,135] text[136,137] end=137
```

## parses: tree

```
Document[0,137]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,45] name="title" name[17,22] content[23,37] startTag[16,23] endTag[37,45]
        childNodes: Text[23,37] value="shell end tags"
      childNodes[1]: Text[45,46] value="\n"
    childNodes[1]: Text[53,54] value="\n"
    childNodes[2]: Element[0,0] name="body"
      childNodes[0]: Element[54,120] name="p" name[55,56] content[57,116] startTag[54,57] endTag[116,120]
        childNodes: Text[57,116] value="the source spelled no shell start tags, only their end tags"
      childNodes[1]: Text[120,137] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<title>shell end tags</title>
</head>
<p>the source spelled no shell start tags, only their end tags</p>


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>shell end tags</title></head><p>the source spelled no shell start tags, only their end tags</p>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<title>shell end tags</title>
</head>
<p>the source spelled no shell start tags, only their end tags</p>
</body>
</html>

```
