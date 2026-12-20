## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,25|23,24] comment[25,35|29,32|25,29]<!-- end=35
```

## parses: tree

```
Document[0,35]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,35] name="html" name[16,20] content[21,35] startTag[15,21]
    childNodes[0]: Comment[25,35] value="foo"
    childNodes[1]: Element[0,0] name="head"
    childNodes[2]: Element[0,0] name="body"
```

## parses: errors

```
warning[21,25]:end-tag-after-implied-root
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html><!--foo--></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html></p><!--foo-->
```
