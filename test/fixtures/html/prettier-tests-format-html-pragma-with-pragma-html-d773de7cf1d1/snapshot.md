## tokenizes: tokens

```
text[0,2] comment[2,18|6,15|2,6]<!-- text[18,19] doctype[19,34|29,33|-1,-1|-1,-1] text[34,35] open[35,41|36,40] text[41,54] close[54,61|56,60] text[61,62] end=62
```

## parses: tree

```
Document[0,62]
  childNodes[0]: Comment[2,18] value=" @format "
  childNodes[1]: Doctype[19,34] name="html"
  childNodes[2]: Element[35,62] name="html" name[36,40] content[41,62] startTag[35,41]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[61,62] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!-- @format -->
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


<!-- @format -->
<!doctype html>
<html>
            </html>

```
