## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="g" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="X"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<g>X</g>
```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: tree

```
Document[0,8]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,8] name="g" svg name[1,2] content[3,4] startTag[0,3] endTag[4,8]
      childNodes: Text[3,4] value="X"
```
