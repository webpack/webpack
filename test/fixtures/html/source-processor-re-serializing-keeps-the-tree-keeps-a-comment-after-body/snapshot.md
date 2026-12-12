## tokenizes: tokens

```
close[0,7|2,6] comment[7,16|11,13|7,11]<!-- end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
    childNodes[2]: Comment[7,16] value="ab"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```

## prints {"mode":"beautify"}: code

```
</body><!--ab-->
```

## prints {"mode":"minify"}: code

```
</body>
```
