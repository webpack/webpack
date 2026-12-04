## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] open[12,16|13,15] text[16,17] close[17,22|19,21] close[22,29|24,28] close[29,36|31,35] end=36
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="math" mathml name[1,5] content[6,29] startTag[0,6] endTag[29,36]
        childNodes: Element[6,29] name="html" mathml name[7,11] content[12,22] startTag[6,12] endTag[22,29]
          childNodes: Element[12,22] name="mi" mathml name[13,15] content[16,17] startTag[12,16] endTag[17,22]
            childNodes: Text[16,17] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<math><html><mi>x</mi></html></math>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="math" mathml name[1,5] content[6,29] startTag[0,6] endTag[29,36]
        childNodes: Element[6,29] name="html" mathml name[7,11] content[12,22] startTag[6,12] endTag[22,29]
          childNodes: Element[12,22] name="mi" mathml name[13,15] content[16,17] startTag[12,16] endTag[17,22]
            childNodes: Text[16,17] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
