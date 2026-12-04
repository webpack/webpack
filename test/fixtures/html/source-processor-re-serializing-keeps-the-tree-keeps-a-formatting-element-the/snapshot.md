## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,19|14,18] end=19
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="nobr" name[1,5] content[6,19] startTag[0,6]
        childNodes[0]: Element[13,19] name="nobr" name[14,18] content[19,19] startTag[13,19]
        childNodes[1]: Element[6,19] name="table" name[7,12] content[13,19] startTag[6,13]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,19]:unexpected-start-tag-implies-table-voodoo warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<nobr><table><nobr></nobr></table></nobr>
```

## prints {"mode":"beautify"}: code

```
<nobr><table><nobr></nobr></table></nobr>
```
