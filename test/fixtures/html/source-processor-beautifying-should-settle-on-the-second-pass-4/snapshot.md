## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] open[10,16|11,15] close[16,23|18,22] close[23,27|25,26] close[27,35|29,34] end=35
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,27] name="p" name[8,9] content[10,23] startTag[7,10] endTag[23,27]
        childNodes: Element[10,16] name="form" name[11,15] content[16,16] startTag[10,16]
      childNodes[1]: Element[0,35] name="table" name[1,6] content[7,27] startTag[0,7] endTag[27,35]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[10,16]:unexpected-form-in-table warning[16,23]:unexpected-end-tag-implies-table-voodoo warning[16,23]:unexpected-end-tag warning[23,27]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"minify"}: code

```
<table><p><form></form></p></table>
```

## prints {"mode":"beautify"}: code

```
<table><p><form></form></p></table>
```
