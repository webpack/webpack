## tokenizes: tokens

```
open[0,3|1,2] close[3,10|5,9] error[16,16]:eof-in-comment comment[10,16|14,16|10,14]<!-- end=16
```

## parses: tree

```
Document[0,16]
  childNodes[0]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,10] name="a" name[1,2] content[3,10] startTag[0,3]
  childNodes[1]: Comment[10,16] value=" a"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:expected-one-end-tag-but-got-another error[16,16]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
<a></a></html><!-- a-->
```

## prints {"mode":"minify"}: code

```
<a></a></html>
```

## prints {"mode":"copy"}: code

```
<a></html><!-- a
```
