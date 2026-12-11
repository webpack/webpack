## tokenizes: tokens

```
open[0,7|1,6] open[7,16|8,15] text[16,17] close[17,22|19,21] close[22,30|24,29] text[30,31] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,39] name="caption" name[8,15] content[16,39] startTag[7,16]
          childNodes: Text[16,31] value="ab"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[17,22]:unexpected-end-tag warning[22,30]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<table><caption>ab</caption></table>
```

## prints {"mode":"minify"}: code

```
<table><caption>ab</table>
```

## prints {"mode":"copy"}: code

```
<table><caption>a</td></tbody>b</table>
```
