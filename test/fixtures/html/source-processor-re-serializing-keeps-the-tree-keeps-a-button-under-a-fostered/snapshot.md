## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,19|16,18] open[19,27|20,26] end=27
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,27] name="button" name[1,7] content[8,27] startTag[0,8]
        childNodes[0]: Element[15,27] name="ol" name[16,18] content[19,27] startTag[15,19]
          childNodes: Element[19,27] name="button" name[20,26] content[27,27] startTag[19,27]
        childNodes[1]: Element[8,27] name="table" name[9,14] content[15,27] startTag[8,15]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,19]:unexpected-start-tag-implies-table-voodoo warning[19,27]:unexpected-start-tag-implies-table-voodoo warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<button><table><ol><button></button></ol></table></button>
```

## prints {"mode":"beautify"}: code

```
<button><table><ol><button></button></ol></table></button>
```
