## tokenizes: tokens

```
open[0,7|1,6] open[7,10|8,9] end=10
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[7,10] name="p" name[8,9] content[10,10] startTag[7,10]
      childNodes[1]: Element[0,10] name="table" name[1,6] content[7,10] startTag[0,7]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,10]:unexpected-start-tag-implies-table-voodoo warning[10,10]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p></p><table></table>
```

## prints {"mode":"beautify"}: code

```
<p></p><table></table>
```
