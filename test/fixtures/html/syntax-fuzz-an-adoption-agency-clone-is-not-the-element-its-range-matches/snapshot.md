## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] open[6,9|7,8] close[9,13|11,12] end=13
```

## parses: tree

```
Document[0,13]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="b" name[1,2] content[3,9] startTag[0,3] endTag[9,13]
        childNodes[0]: Element[3,6] name="b" name[4,5] content[6,6] startTag[3,6]
        childNodes[1]: Element[6,13] name="p" name[7,8] content[9,13] startTag[6,9]
          childNodes: Element[0,13] name="b"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[9,13]:adoption-agency-1.3 warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b><b></b><p><b></b></p></b>
```

## prints {"mode":"copy"}: code

```
<b><b><p></b>
```
