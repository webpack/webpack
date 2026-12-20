## tokenizes: tokens

```
text[0,2] comment[2,24|6,21|2,6]<!-- text[24,25] doctype[25,40|35,39|-1,-1|-1,-1] text[40,41] open[41,47|42,46] text[47,60] close[60,67|62,66] text[67,68] end=68
```

## parses: tree

```
Document[0,68]
  childNodes[0]: Comment[2,24] value=" @not-a-pragma "
  childNodes[1]: Doctype[25,40] name="html"
  childNodes[2]: Element[41,68] name="html" name[42,46] content[47,68] startTag[41,47]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[67,68] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!-- @not-a-pragma -->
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


<!-- @not-a-pragma -->
<!doctype html>
<html>
            </html>

```
