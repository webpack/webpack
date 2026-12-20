## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] close[11,18|13,17] close[18,28|20,27] close[28,34|30,33] close[34,45|36,44] close[45,52|47,51] text[52,55] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,55] name="table" name[1,6] content[7,55] startTag[0,7]
        childNodes: Element[7,55] name="tbody" name[8,10] content[11,55]
          childNodes: Element[7,55] name="tr" name[8,10] content[11,55]
            childNodes: Element[7,55] name="td" name[8,10] content[11,55] startTag[7,11]
              childNodes: Text[52,55] value="foo"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-cell-in-table-body warning[11,18]:unexpected-end-tag warning[18,28]:unexpected-end-tag warning[28,34]:unexpected-end-tag warning[34,45]:unexpected-end-tag warning[45,52]:unexpected-end-tag warning[55,55]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><td>foo</td></table>
```

## prints {"mode":"minify"}: code

```
<table><td>foo</table>
```

## prints {"mode":"copy"}: code

```
<table><td></body></caption></col></colgroup></html>foo
```
