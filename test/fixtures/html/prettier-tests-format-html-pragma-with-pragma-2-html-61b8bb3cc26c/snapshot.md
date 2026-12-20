## tokenizes: tokens

```
text[0,2] comment[2,20|6,17|2,6]<!-- text[20,21] doctype[21,36|31,35|-1,-1|-1,-1] text[36,37] open[37,43|38,42] text[43,56] close[56,63|58,62] text[63,64] end=64
```

## parses: tree

```
Document[0,64]
  childNodes[0]: Comment[2,20] value=" @prettier "
  childNodes[1]: Doctype[21,36] name="html"
  childNodes[2]: Element[37,64] name="html" name[38,42] content[43,64] startTag[37,43]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[63,64] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!-- @prettier -->
<!doctype html>
<html><body>
</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
</body></html>
```

## prints {"mode":"copy"}: code

```


<!-- @prettier -->
<!doctype html>
<html>
            </html>

```
