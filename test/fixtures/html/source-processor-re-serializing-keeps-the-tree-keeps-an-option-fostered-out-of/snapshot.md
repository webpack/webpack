## tokenizes: tokens

```
open[0,8|1,7] open[8,15|9,14] open[15,23|16,22] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,23] name="option" name[1,7] content[8,23] startTag[0,8]
        childNodes[0]: Element[15,23] name="option" name[16,22] content[23,23] startTag[15,23]
        childNodes[1]: Element[8,23] name="table" name[9,14] content[15,23] startTag[8,15]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[15,23]:unexpected-start-tag-implies-table-voodoo warning[23,23]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<option><table><option></option></table></option>
```

## prints {"mode":"minify"}: code

```
<option><table><option></option></table>
```

## prints {"mode":"copy"}: code

```
<option><table><option>
```
