## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] close[29,36|31,35] text[36,37] open[37,43|38,42] close[43,50|45,49] text[50,51] close[51,58|53,57] text[58,59] end=59
```

## parses: tree

```
Document[0,59]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,59] name="html" name[17,21] content[22,59] startTag[16,22]
    childNodes[0]: Element[23,29] name="head" name[24,28] content[29,29] startTag[23,29]
    childNodes[1]: Text[36,37] value="\n"
    childNodes[2]: Element[37,59] name="body" name[38,42] content[43,59] startTag[37,43]
      childNodes: Text[50,59] value="\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head></head>
<body></body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head></head><body>

</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html>
<head></head>
<body></body>
</html>

```
