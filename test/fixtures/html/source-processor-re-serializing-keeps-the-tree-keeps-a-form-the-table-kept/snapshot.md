## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] open[10,16|11,15] end=16
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,16] name="p" name[8,9] content[10,16] startTag[7,10]
        childNodes: Element[10,16] name="form" name[11,15] content[16,16] startTag[10,16]
      childNodes[1]: Element[0,16] name="table" name[1,6] content[7,16] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[10,16]:unexpected-form-in-table warning[16,16]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><p><form></form></p></table>
```

## prints {"mode":"beautify"}: code

```
<table><p><form></form></p></table>
```
