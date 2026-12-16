## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,35|28,34] text[35,38] close[38,47|40,46] open[47,55|48,54] text[55,58] close[58,67|60,66] close[67,74|69,73] open[74,80|75,79] text[80,81] close[81,88|83,87] close[88,95|90,94] end=95
```

## parses: tree

```
Document[0,95]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,95] name="html" name[16,20] content[21,88] startTag[15,21] endTag[88,95]
    childNodes[0]: Element[21,67] name="head" name[22,26] content[27,67] startTag[21,27]
      childNodes[0]: Element[27,47] name="script" name[28,34] content[35,38] startTag[27,35] endTag[38,47]
        childNodes: Text[35,38] value="a()"
      childNodes[1]: Element[47,67] name="script" name[48,54] content[55,58] startTag[47,55] endTag[58,67]
        childNodes: Text[55,58] value="b()"
    childNodes[1]: Element[74,95] name="body" name[75,79] content[80,95] startTag[74,80]
      childNodes: Text[80,81] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><head><script>a()</script><script>b()</script></head
  ><body>x</body></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><script>a()</script><script>b()</script></head><body>x</body></html>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<!doctype html><head><script>a()
;b()</script></head><body>x</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><head><script>a()</script><script>b()</script></head><body>x</body></html>
```
