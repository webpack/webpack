## tokenizes: tokens

```
open[0,3|1,2] close[3,10|5,9] comment[10,18|14,15|10,14]<!-- text[18,20] end=20
```

## parses: tree

```
Document[0,20]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="a" name[1,2] content[3,20] startTag[0,3]
        childNodes: Text[18,20] value=" x"
  childNodes[1]: Comment[10,18] value="c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:expected-one-end-tag-but-got-another warning[18,20]:expected-eof-but-got-char warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a> x</a></html><!--c-->
```

## prints {"mode":"minify"}: code

```
<a> x</a></html>
```

## prints {"mode":"copy"}: code

```
<a></html><!--c--> x
```
