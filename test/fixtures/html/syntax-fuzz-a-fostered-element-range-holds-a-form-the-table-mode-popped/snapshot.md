## tokenizes: tokens

```
open[0,8|1,6] open[8,11|9,10] open[11,18|12,16] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[8,22] name="a" name[9,10] content[11,18] startTag[8,11] endTag[18,22]
        childNodes: Element[11,18] name="form" name[12,16] content[18,18] startTag[11,18]
      childNodes[1]: Element[0,22] name="table" name[1,6] content[8,22] startTag[0,8]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[8,11]:unexpected-start-tag-implies-table-voodoo warning[11,18]:unexpected-form-in-table warning[18,22]:unexpected-end-tag-implies-table-voodoo warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<a><form ></form></a><table ></table>
```

## prints {"mode":"minify"}: code

```
<a><form></form></a><table></table>
```

## prints {"mode":"copy"}: code

```
<table ><a><form ></a>
```
