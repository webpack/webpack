## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,23|14,22] open[23,27|24,26] close[27,32|29,31] open[32,37|33,36] close[37,48|39,47] close[48,56|50,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,56] name="body" name[1,5] content[6,56] startTag[0,6]
      childNodes: Element[6,56] name="table" name[7,12] content[13,48] startTag[6,13] endTag[48,56]
        childNodes: Element[13,48] name="template" name[14,22] content[23,37] startTag[13,23] endTag[37,48]
          content: DocumentFragment[0,0]
            childNodes: Element[23,37] name="td" name[24,26] content[27,37] startTag[23,27]
              childNodes: Element[32,37] name="div" name[33,36] content[37,37] startTag[32,37]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[27,32]:unexpected-end-tag warning[37,48]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<body><table><template><td><div></div></td></template></table></body>
```

## prints {"mode":"copy"}: code

```
<body><table><template><td></tr><div></template></table>
```
