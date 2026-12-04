## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,32] close[32,40|34,39] close[40,46|42,45] end=46
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,46] name="svg" svg name[1,4] content[5,40] startTag[0,5] endTag[40,46]
        childNodes: Element[5,40] name="title" svg name[6,11] content[12,32] startTag[5,12] endTag[32,40]
          childNodes: Element[12,32] name="span" name[13,17] content[18,25] startTag[12,18] endTag[25,32]
            childNodes: Text[24,25] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[18,24]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<svg><title><span>x</span></title></svg>
```

## prints {"mode":"beautify"}: code

```
<svg><title><span>x</span></title></svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,46] name="svg" svg name[1,4] content[5,40] startTag[0,5] endTag[40,46]
        childNodes: Element[5,40] name="title" svg name[6,11] content[12,32] startTag[5,12] endTag[32,40]
          childNodes: Element[12,32] name="span" name[13,17] content[18,25] startTag[12,18] endTag[25,32]
            childNodes: Text[24,25] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[18,24]:unexpected-end-tag
```
