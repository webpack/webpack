## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,19|14,18] close[19,26|21,25] close[26,34|28,33] close[34,41|36,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="nobr" name[1,5] content[6,34] startTag[0,6] endTag[34,41]
        childNodes[0]: Element[13,26] name="nobr" name[14,18] content[19,19] startTag[13,19] endTag[19,26]
        childNodes[1]: Element[6,34] name="table" name[7,12] content[13,26] startTag[6,13] endTag[26,34]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,19]:unexpected-start-tag-implies-table-voodoo warning[19,26]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<nobr><table><nobr></nobr></table></nobr>
```
