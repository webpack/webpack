## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] close[8,12|10,11] text[12,13] close[13,17|15,16] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="p" name[1,2] content[3,8] startTag[0,3] endTag[8,12]
        childNodes[0]: Text[3,4] value="1"
        childNodes[1]: Element[4,8] name="b" name[5,6] content[7,8] startTag[4,7]
          childNodes: Text[7,8] value="2"
      childNodes[1]: Element[0,17] name="b"
        childNodes: Text[12,13] value="3"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[8,12]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<p>1<b>2</b></p><b>3</b>
```

## prints {"mode":"copy"}: code

```
<p>1<b>2</p>3</b>
```
