## tokenizes: tokens

```
open[0,3|1,2] open[3,10|4,9] open[10,18|11,17] end=18
```

## parses: tree

```
Document[0,18]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,18] name="p" name[1,2] content[3,18] startTag[0,3]
        childNodes[0]: Element[10,18] name="center" name[11,17] content[18,18] startTag[10,18]
        childNodes[1]: Element[3,18] name="table" name[4,9] content[10,18] startTag[3,10]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,18]:unexpected-start-tag-implies-table-voodoo warning[18,18]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><table><center></center></table></p>
```

## prints {"mode":"minify"}: code

```
<p><table><center></center></table>
```

## prints {"mode":"copy"}: code

```
<p><table><center>
```
