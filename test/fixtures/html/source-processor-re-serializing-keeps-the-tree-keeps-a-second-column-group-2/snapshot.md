## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,16|12,15] open[16,20|17,19] close[20,25|22,24] open[25,35|26,34] open[35,40|36,39] close[40,48|42,47] close[48,53|50,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,53] name="dd" name[1,3] content[4,48] startTag[0,4] endTag[48,53]
        childNodes[0]: Element[16,25] name="dd" name[17,19] content[20,20] startTag[16,20] endTag[20,25]
        childNodes[1]: Element[4,48] name="table" name[5,10] content[11,40] startTag[4,11] endTag[40,48]
          childNodes[0]: Element[11,16] name="colgroup" name[12,15] content[16,16]
            childNodes: Element[11,16] name="col" selfClosing name[12,15] content[16,16] startTag[11,16]
          childNodes[1]: Element[25,40] name="colgroup" name[26,34] content[35,40] startTag[25,35]
            childNodes: Element[35,40] name="col" selfClosing name[36,39] content[40,40] startTag[35,40]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[16,20]:unexpected-start-tag-implies-table-voodoo warning[20,25]:unexpected-end-tag-implies-table-voodoo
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
<dd><table><col><dd></dd><colgroup><col></table></dd>
```
