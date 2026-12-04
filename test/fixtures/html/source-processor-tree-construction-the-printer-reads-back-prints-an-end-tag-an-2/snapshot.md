## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,26] close[26,34|28,33] close[34,40|36,39] end=40
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes: Element[5,34] name="title" svg name[6,11] content[12,26] startTag[5,12] endTag[26,34]
          childNodes: Element[12,26] name="span" name[13,17] content[18,19] startTag[12,18] endTag[19,26]
            childNodes: Text[18,19] value="x"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><title><span>x</span></title></svg>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="svg" svg name[1,4] content[5,34] startTag[0,5] endTag[34,40]
        childNodes: Element[5,34] name="title" svg name[6,11] content[12,26] startTag[5,12] endTag[26,34]
          childNodes: Element[12,26] name="span" name[13,17] content[18,19] startTag[12,18] endTag[19,26]
            childNodes: Text[18,19] value="x"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
