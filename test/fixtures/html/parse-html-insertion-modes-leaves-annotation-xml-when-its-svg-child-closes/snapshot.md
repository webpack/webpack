## tokenizes: tokens

```
open[0,6|1,5] open[6,22|7,21] open[22,27|23,26] close[27,33|29,32] close[33,50|35,49] open[50,54|51,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,54] name="math" mathml name[1,5] content[6,54] startTag[0,6]
        childNodes[0]: Element[6,50] name="annotation-xml" mathml name[7,21] content[22,33] startTag[6,22] endTag[33,50]
          childNodes: Element[22,33] name="svg" svg name[23,26] content[27,27] startTag[22,27] endTag[27,33]
        childNodes[1]: Element[50,54] name="mi" mathml name[51,53] content[54,54] startTag[50,54]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[54,54]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<math><annotation-xml><svg></svg></annotation-xml><mi></mi></math>
```

## prints {"mode":"copy"}: code

```
<math><annotation-xml><svg></svg></annotation-xml><mi>
```
