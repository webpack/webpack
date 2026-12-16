## tokenizes: tokens

```
open[0,6|1,5] attr[22,30|32,53|31,32|53,54]" open[6,55|7,21] open[55,58|56,57] text[58,59] close[59,63|61,62] close[63,80|65,79] close[80,87|82,86] end=87
```

## parses: tree

```
Document[0,87]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,87] name="math" mathml name[1,5] content[6,80] startTag[0,6] endTag[80,87]
        childNodes: Element[6,80] name="annotation-xml" mathml name[7,21] content[55,63] startTag[6,55] endTag[63,80]
          attributes: Attribute[22,54] name="encoding" value="APPLICATION/XHTML+XML" name[22,30] value[32,53]
          childNodes: Element[55,63] name="p" name[56,57] content[58,59] startTag[55,58] endTag[59,63]
            childNodes: Text[58,59] value="b"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<math
  ><annotation-xml encoding="APPLICATION/XHTML+XML"
    ><p>b</p></annotation-xml
  ></math
>
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml encoding=APPLICATION/XHTML+XML><p>b</p></annotation-xml></math>
```

## prints {"mode":"copy"}: code

```
<math><annotation-xml encoding="APPLICATION/XHTML+XML"><p>b</p></annotation-xml></math>
```
