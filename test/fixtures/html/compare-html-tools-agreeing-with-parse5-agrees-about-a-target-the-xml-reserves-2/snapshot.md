## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] warning[10,13]:disallowed-processing-instruction-target comment[8,15|9,15|8,9]< end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Comment[8,15] value="?xml\nv"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,13]:disallowed-processing-instruction-target
```

## prints {"mode":"beautify"}: code

```
<p>a</p><?xml
v>
```

## prints {"mode":"copy"}: code

```
<p>a</p><?xml
v
```
