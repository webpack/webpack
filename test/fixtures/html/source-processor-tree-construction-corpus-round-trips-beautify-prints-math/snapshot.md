## tokenizes: tokens

```
open[0,6|1,5] open[6,22|7,21] close[22,28|24,27] text[28,29] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="math" mathml name[1,5] content[6,29] startTag[0,6]
        childNodes: Element[6,29] name="annotation-xml" mathml name[7,21] content[22,29] startTag[6,22]
          childNodes: Text[28,29] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[22,28]:unexpected-end-tag warning[22,28]:unexpected-end-tag warning[29,29]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml>x</annotation-xml></math>
```

## prints {"mode":"beautify"}: code

```
<math><annotation-xml>x</annotation-xml></math>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="math" mathml name[1,5] content[6,29] startTag[0,6]
        childNodes: Element[6,29] name="annotation-xml" mathml name[7,21] content[22,29] startTag[6,22]
          childNodes: Text[28,29] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[22,28]:unexpected-end-tag warning[22,28]:unexpected-end-tag warning[29,29]:expected-closing-tag-but-got-eof
```
