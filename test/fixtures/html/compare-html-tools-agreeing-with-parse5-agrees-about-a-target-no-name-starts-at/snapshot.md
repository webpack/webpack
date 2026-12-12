## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] warning[10,11]:invalid-first-character-of-processing-instruction-target comment[8,12|9,12|8,9]< end=12
```

## parses: tree

```
Document[0,12]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="a"
      childNodes[1]: Comment[8,12] value="?1x"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,11]:invalid-first-character-of-processing-instruction-target
```

## prints {"mode":"beautify"}: code

```
<p>a</p><?1x>
```

## prints {"mode":"copy"}: code

```
<p>a</p><?1x
```
