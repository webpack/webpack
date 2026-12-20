## tokenizes: tokens

```
text[0,2] attr[8,9|10,11] attr[12,13|14,15] open[2,16|3,7] close[16,23|18,22] comment[23,31|27,28|23,27]<!-- end=31
```

## parses: tree

```
Document[0,31]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,2] value="ab"
    attributes[0]: Attribute[8,11] name="b" value="2" name[8,9] value[10,11]
    attributes[1]: Attribute[12,15] name="a" value="1" name[12,13] value[14,15]
  childNodes[1]: Comment[23,31] value="0"
```

## parses: errors

```
warning[0,2]:expected-doctype-but-got-chars warning[2,16]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<html b="2" a="1">ab</html><!--0-->
```

## prints {"mode":"minify"}: code

```
<html b=2 a=1>ab</html>
```

## prints {"mode":"copy"}: code

```
ab<html B=2 a=1></html><!--0-->
```
