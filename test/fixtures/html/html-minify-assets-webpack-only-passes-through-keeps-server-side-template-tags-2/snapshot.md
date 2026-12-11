## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] comment[12,26|16,23|12,16]<!-- open[26,29|27,28] text[29,30] close[30,34|32,33] close[34,41|36,40] close[41,48|43,47] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,48] name="html" name[1,5] content[6,41] startTag[0,6] endTag[41,48]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[6,48] name="body" name[7,11] content[12,48] startTag[6,12]
      childNodes[0]: Comment[12,26] value=" inert "
      childNodes[1]: Element[26,34] name="p" name[27,28] content[29,30] startTag[26,29] endTag[30,34]
        childNodes: Text[29,30] value="a"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html><body><!-- inert --><p>a</p></body></html>
```

## prints {"mode":"minify"}: code

```
<body><p>a</body></html>
```
