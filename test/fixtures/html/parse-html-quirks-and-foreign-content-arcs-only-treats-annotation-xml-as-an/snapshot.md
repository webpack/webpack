## tokenizes: tokens

```
open[0,6|1,5] attr[22,30|32,41|31,32|41,42]" open[6,43|7,21] open[43,46|44,45] text[46,47] close[47,51|49,50] close[51,68|53,67] close[68,75|70,74] end=75
```

## parses: tree

```
Document[0,75]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,75] name="math" mathml name[1,5] content[6,68] startTag[0,6] endTag[68,75]
        childNodes: Element[6,68] name="annotation-xml" mathml name[7,21] content[43,51] startTag[6,43] endTag[51,68]
          attributes: Attribute[22,42] name="encoding" value="text/html" name[22,30] value[32,41]
          childNodes: Element[43,51] name="p" name[44,45] content[46,47] startTag[43,46] endTag[47,51]
            childNodes: Text[46,47] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<math><annotation-xml encoding="text/html"><p>b</p></annotation-xml></math>
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml encoding=text/html><p>b</p></annotation-xml></math>
```
