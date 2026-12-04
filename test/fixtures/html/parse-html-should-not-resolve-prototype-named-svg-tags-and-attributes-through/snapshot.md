## tokenizes: tokens

```
open[0,5|1,4] attr[18,26|28,29|27,28|29,30]" open[5,31|6,17] close[31,45|33,44] close[45,51|47,50] end=51
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="svg" svg name[1,4] content[5,45] startTag[0,5] endTag[45,51]
        childNodes: Element[5,45] name="constructor" svg name[6,17] content[31,31] startTag[5,31] endTag[31,45]
          attributes: Attribute[18,30] name="tostring" value="x" name[18,26] value[28,29]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<svg><constructor toString=x></constructor></svg>
```

## parses {"fields":["name"],"check":{"fixture":"names"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="svg" svg name[1,4] content[5,45] startTag[0,5] endTag[45,51]
        childNodes: Element[5,45] name="constructor" svg name[6,17] content[31,31] startTag[5,31] endTag[31,45]
          attributes: Attribute[18,30] name="tostring" value="x" name[18,26] value[28,29]
```

## parses {"fields":["name"],"check":{"fixture":"names"}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## parses {"fields":["name"],"check":{"fixture":"names"}}: fields

```
Document[0,0] name=""
  Element[0,0] name="html"
    Element[0,0] name="head"
    Element[0,0] name="body"
      Element[0,51] name="svg"
        Element[5,45] name="constructor"
          Attribute[18,30] name="tostring"
```

## parses {"fields":["name"],"check":{"fixture":"names"}}: check

```
{"asserted":["constructor","tostring"]}
```
