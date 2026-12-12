## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] close[14,22|16,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="table" name[1,6] content[7,22] startTag[0,7]
        childNodes: Element[7,22] name="tbody" name[8,13] content[14,22] startTag[7,14]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[14,22]:unexpected-end-tag-in-table-body warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tbody></tbody></table>
```

## prints {"mode":"minify"}: code

```
<table><tbody></table>
```

## prints {"mode":"copy"}: code

```
<table><tbody></thead>
```
