## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,16|12,15] open[16,20|17,19] open[20,25|21,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,25] name="dd" name[1,3] content[4,25] startTag[0,4]
        childNodes[0]: Element[16,20] name="dd" name[17,19] content[20,20] startTag[16,20]
        childNodes[1]: Element[4,25] name="table" name[5,10] content[11,25] startTag[4,11]
          childNodes[0]: Element[11,16] name="colgroup" name[12,15] content[16,16]
            childNodes: Element[11,16] name="col" selfClosing name[12,15] content[16,16] startTag[11,16]
          childNodes[1]: Element[20,25] name="colgroup" name[21,24] content[25,25]
            childNodes: Element[20,25] name="col" selfClosing name[21,24] content[25,25] startTag[20,25]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-start-tag-implies-table-voodoo warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<dd><table><col /><dd></dd><colgroup><col /></colgroup></table></dd>
```

## prints {"mode":"minify"}: code

```
<dd><table><col><dd></dd><colgroup><col></table>
```

## prints {"mode":"copy"}: code

```
<dd><table><col><dd><col>
```
