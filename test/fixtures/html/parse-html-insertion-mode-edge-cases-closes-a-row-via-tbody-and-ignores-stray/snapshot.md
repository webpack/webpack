## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] open[14,18|15,17] open[18,22|19,21] text[22,23] close[23,28|25,27] close[28,36|30,35] close[36,44|38,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="table" name[1,6] content[7,36] startTag[0,7] endTag[36,44]
        childNodes: Element[7,28] name="tbody" name[8,13] content[14,28] startTag[7,14]
          childNodes: Element[14,28] name="tr" name[15,17] content[18,28] startTag[14,18]
            childNodes: Element[18,28] name="td" name[19,21] content[22,23] startTag[18,22] endTag[23,28]
              childNodes: Text[22,23] value="a"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tbody><tr><td>a</td></tr></tbody></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>a</table>
```

## prints {"mode":"copy"}: code

```
<table><tbody><tr><td>a</td></tbody></table>
```
