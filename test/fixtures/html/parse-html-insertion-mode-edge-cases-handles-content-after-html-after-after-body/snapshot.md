## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] close[8,15|10,14] comment[15,23|19,20|15,19]<!-- text[23,24] end=24
```

## parses: tree

```
Document[0,24]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Text[23,24] value="z"
  childNodes[1]: Comment[15,23] value="c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[23,24]:expected-eof-but-got-char
```

## prints {"mode":"beautify"}: code

```
<p>a</p>z</html><!--c-->
```

## prints {"mode":"minify"}: code

```
<p>a</p>z</html>
```

## prints {"mode":"copy"}: code

```
<p>a</p></html><!--c-->z
```
