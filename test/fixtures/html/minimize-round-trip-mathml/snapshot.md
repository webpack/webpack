## tokenizes: tokens

```
open[0,6|1,5] open[6,10|7,9] text[10,11] close[11,16|13,15] attr[32,40|42,51|41,42|51,52]" open[16,53|17,31] open[53,58|54,57] text[58,59] close[59,65|61,64] close[65,82|67,81] close[82,89|84,88] end=89
```

## parses: tree

```
Document[0,89]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,89] name="math" mathml name[1,5] content[6,82] startTag[0,6] endTag[82,89]
        childNodes[0]: Element[6,16] name="mi" mathml name[7,9] content[10,11] startTag[6,10] endTag[11,16]
          childNodes: Text[10,11] value="x"
        childNodes[1]: Element[16,82] name="annotation-xml" mathml name[17,31] content[53,65] startTag[16,53] endTag[65,82]
          attributes: Attribute[32,52] name="encoding" value="text/html" name[32,40] value[42,51]
          childNodes: Element[53,65] name="div" name[54,57] content[58,59] startTag[53,58] endTag[59,65]
            childNodes: Text[58,59] value="y"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<math
  ><mi>x</mi
  ><annotation-xml encoding="text/html"><div>y</div></annotation-xml></math
>
```

## prints {"mode":"minify"}: code

```
<math><mi>x</mi><annotation-xml encoding=text/html><div>y</div></annotation-xml></math>
```

## prints {"mode":"copy"}: code

```
<math><mi>x</mi><annotation-xml encoding="text/html"><div>y</div></annotation-xml></math>
```
