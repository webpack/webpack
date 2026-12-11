## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] attr[39,46|48,53|47,48|53,54]" attr[55,58|60,64|59,60|64,65]" open[31,66|32,38] close[66,75|68,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
      childNodes[1]: Element[31,75] name="script" name[32,38] content[66,66] startTag[31,66] endTag[66,75]
        attributes[0]: Attribute[39,54] name="charset" value="utf-8" name[39,46] value[48,53]
        attributes[1]: Attribute[55,65] name="src" value="a.js" name[55,58] value[60,64]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title><script charset="utf-8" src="a.js"></script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><script charset=utf-8 src=a.js></script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><title>t</title><script charset=utf-8 src=a.js></script>
```
