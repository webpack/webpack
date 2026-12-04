## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,15|12,14] end=15
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="h2" name[1,3] content[4,15] startTag[0,4]
        childNodes[0]: Element[11,15] name="h1" name[12,14] content[15,15] startTag[11,15]
        childNodes[1]: Element[4,15] name="table" name[5,10] content[11,15] startTag[4,11]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[11,15]:unexpected-start-tag-implies-table-voodoo warning[15,15]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<h2><table><h1></h1></table></h2>
```

## prints {"mode":"beautify"}: code

```
<h2><table><h1></h1></table></h2>
```
