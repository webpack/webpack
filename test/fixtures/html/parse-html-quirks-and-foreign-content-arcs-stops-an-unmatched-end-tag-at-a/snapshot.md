## tokenizes: tokens

```
open[0,6|1,5] attr[22,30|32,41|31,32|41,42]" open[6,43|7,21] open[43,46|44,45] text[46,47] close[47,53|49,52] text[53,54] close[54,58|56,57] close[58,75|60,74] close[75,82|77,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,82] name="math" mathml name[1,5] content[6,75] startTag[0,6] endTag[75,82]
        childNodes: Element[6,75] name="annotation-xml" mathml name[7,21] content[43,58] startTag[6,43] endTag[58,75]
          attributes: Attribute[22,42] name="encoding" value="text/html" name[22,30] value[32,41]
          childNodes: Element[43,58] name="b" name[44,45] content[46,54] startTag[43,46] endTag[54,58]
            childNodes: Text[46,54] value="xy"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[47,53]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<math><annotation-xml encoding="text/html"><b>xy</b></annotation-xml></math>
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml encoding=text/html><b>xy</b></annotation-xml></math>
```

## prints {"mode":"copy"}: code

```
<math><annotation-xml encoding="text/html"><b>x</foo>y</b></annotation-xml></math>
```
