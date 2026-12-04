## tokenizes: tokens

```
open[0,6|1,5] open[6,22|7,21] text[22,23] close[23,40|25,39] close[40,47|42,46] end=47
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="math" mathml name[1,5] content[6,40] startTag[0,6] endTag[40,47]
        childNodes: Element[6,40] name="annotation-xml" mathml name[7,21] content[22,23] startTag[6,22] endTag[23,40]
          childNodes: Text[22,23] value="x"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<math><annotation-xml>x</annotation-xml></math>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="math" mathml name[1,5] content[6,40] startTag[0,6] endTag[40,47]
        childNodes: Element[6,40] name="annotation-xml" mathml name[7,21] content[22,23] startTag[6,22] endTag[23,40]
          childNodes: Text[22,23] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
