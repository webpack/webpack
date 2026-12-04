## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] close[10,16|12,15] close[16,22|18,21] text[22,23] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,22] name="div" name[1,4] content[5,16] startTag[0,5] endTag[16,22]
        childNodes: Element[5,16] name="svg" svg name[6,9] content[10,10] startTag[5,10] endTag[10,16]
      childNodes[1]: Text[22,23] value="a"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><svg></svg></div>a
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,22] name="div" name[1,4] content[5,16] startTag[0,5] endTag[16,22]
        childNodes: Element[5,16] name="svg" svg name[6,9] content[10,10] startTag[5,10] endTag[10,16]
      childNodes[1]: Text[22,23] value="a"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
