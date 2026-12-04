## tokenizes: tokens

```
open[0,3|1,2] open[3,12|4,11] open[12,19|13,18] open[19,25|20,24] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="i" name[1,2] content[3,25] startTag[0,3] endTag[25,29]
        childNodes: Element[3,29] name="article" name[4,11] content[12,29] startTag[3,12]
          childNodes[0]: Element[19,29] name="desc" name[20,24] content[25,29] startTag[19,25]
          childNodes[1]: Element[12,29] name="table" name[13,18] content[19,29] startTag[12,19]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[19,25]:unexpected-start-tag-implies-table-voodoo warning[25,29]:unexpected-end-tag-implies-table-voodoo warning[25,29]:adoption-agency-4.4 warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<i><article><desc></desc><table></table></article></i>
```

## prints {"mode":"beautify"}: code

```
<i><article><desc></desc><table></table></article></i>
```
