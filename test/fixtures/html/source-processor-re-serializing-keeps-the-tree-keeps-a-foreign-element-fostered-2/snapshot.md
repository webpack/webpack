## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,16|12,15] open[16,20|17,19] end=20
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="h2" name[1,3] content[4,20] startTag[0,4]
        childNodes[0]: Element[11,16] name="svg" svg name[12,15] content[16,16] startTag[11,16]
        childNodes[1]: Element[16,20] name="h1" name[17,19] content[20,20] startTag[16,20]
        childNodes[2]: Element[4,20] name="table" name[5,10] content[11,20] startTag[4,11]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[11,16]:unexpected-start-tag-implies-table-voodoo warning[16,20]:unexpected-html-element-in-foreign-content warning[16,20]:unexpected-start-tag-implies-table-voodoo warning[20,20]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<h2><table><svg></svg><h1></h1></table></h2>
```

## prints {"mode":"beautify"}: code

```
<h2><table><svg></svg><h1></h1></table></h2>
```
