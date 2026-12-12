## tokenizes: tokens

```
open[0,3|1,2] open[3,7|4,6] open[7,10|8,9] open[10,13|11,12] open[13,16|14,15] open[16,23|17,22] close[23,27|25,26] close[27,32|29,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
        childNodes: Element[3,7] name="em" name[4,6] content[7,7] startTag[3,7]
          childNodes: Element[7,10] name="x" name[8,9] content[10,10] startTag[7,10]
            childNodes: Element[10,13] name="y" name[11,12] content[13,13] startTag[10,13]
              childNodes: Element[13,16] name="z" name[14,15] content[16,16] startTag[13,16]
      childNodes[1]: Element[16,32] name="aside" name[17,22] content[23,32] startTag[16,23]
        childNodes: Element[0,27] name="b"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[23,27]:adoption-agency-1.3 warning[27,32]:unexpected-end-tag warning[32,32]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b><em><x><y><z></z></y></x></em></b><aside><b></b></aside>
```

## prints {"mode":"copy"}: code

```
<b><em><x><y><z><aside></b></em>
```
