## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,19|16,18] open[19,27|20,26] close[27,36|29,35] close[36,41|38,40] close[41,49|43,48] close[49,58|51,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,58] name="button" name[1,7] content[8,49] startTag[0,8] endTag[49,58]
        childNodes[0]: Element[15,41] name="ol" name[16,18] content[19,36] startTag[15,19] endTag[36,41]
          childNodes: Element[19,36] name="button" name[20,26] content[27,27] startTag[19,27] endTag[27,36]
        childNodes[1]: Element[8,49] name="table" name[9,14] content[15,41] startTag[8,15] endTag[41,49]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,19]:unexpected-start-tag-implies-table-voodoo warning[19,27]:unexpected-start-tag-implies-table-voodoo warning[27,36]:unexpected-end-tag-implies-table-voodoo warning[36,41]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<button><table><ol><button></button></ol></table></button>
```
