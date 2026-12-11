## tokenizes: tokens

```
text[0,1] close[1,8|3,7] comment[8,16|12,13|8,12]<!-- end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,1] value="x"
    childNodes[2]: Comment[8,16] value="c"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
x</body><!--c-->
```

## prints {"mode":"minify"}: code

```
x</body>
```
