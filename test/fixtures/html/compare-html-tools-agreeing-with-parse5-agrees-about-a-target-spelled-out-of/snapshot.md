## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] warning[11,12]:invalid-processing-instruction-target comment[8,13|9,13|8,9]< end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Comment[8,13] value="?x$y"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[11,12]:invalid-processing-instruction-target
```

## prints {"mode":"beautify"}: code

```
<p>a</p><?x$y>
```

## prints {"mode":"copy"}: code

```
<p>a</p><?x$y
```
