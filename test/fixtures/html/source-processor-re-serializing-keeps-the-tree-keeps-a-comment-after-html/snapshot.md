## tokenizes: tokens

```
close[0,7|2,6] comment[7,15|11,12|7,11]<!-- end=15
```

## parses: tree

```
Document[0,15]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
  childNodes[1]: Comment[7,15] value="x"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```

## prints {"mode":"beautify"}: code

```
</html><!--x-->
```

## prints {"mode":"minify"}: code

```
</html>
```
