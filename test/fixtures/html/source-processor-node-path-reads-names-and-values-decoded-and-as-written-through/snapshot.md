## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] text[18,27] close[27,31|29,30] comment[31,39|35,36|31,35]<!-- end=39
```

## parses: tree

```
Document[0,39]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,31] name="b" name[16,17] content[18,27] startTag[15,18] endTag[27,31]
        childNodes: Text[18,27] value="a & b"
      childNodes[1]: Comment[31,39] value="c"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><b>a &amp; b</b><!--c-->
```

## prints {"mode":"minify"}: code

```
<!doctype html><b>a & b</b>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><B>a &amp; b</B><!--c-->
```
