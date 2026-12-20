## tokenizes: tokens

```
attr[6,7|9,10|8,9|10,11]" attr[12,13|15,16|14,15|16,17]" open[0,18|1,5] text[18,20] close[20,27|22,26] comment[27,35|31,32|27,31]<!-- end=35
```

## parses: tree

```
Document[0,35]
  childNodes[0]: Element[0,35] name="html" name[1,5] content[18,35] startTag[0,18]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[18,20] value="ab"
    attributes[0]: Attribute[6,11] name="b" value="2" name[6,7] value[9,10]
    attributes[1]: Attribute[12,17] name="a" value="1" name[12,13] value[15,16]
  childNodes[1]: Comment[27,35] value="0"
```

## parses: errors

```
warning[0,18]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html b="2" a="1">ab</html><!--0-->
```

## prints {"mode":"minify"}: code

```
<html b=2 a=1>ab</html>
```
