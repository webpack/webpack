## tokenizes: tokens

```
open[0,3|1,2] close[3,10|5,9] text[10,11] end=11
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="g" name[1,2] content[3,11] startTag[0,3]
        childNodes: Text[10,11] value="X"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,10]:unexpected-end-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<g>X</g>
```

## prints {"mode":"beautify","fragmentContext":"svg path"}: code

```
<g>X</g>
```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,11] name="g" svg name[1,2] content[3,11] startTag[0,3]
      childNodes: Text[10,11] value="X"
```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: errors

```
warning[3,10]:unexpected-end-tag warning[3,10]:unexpected-end-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"svg path"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,11] name="g" svg name[1,2] content[3,11] startTag[0,3]
      childNodes: Text[10,11] value="X"
```

## parses {"options":{"fragmentContext":"svg path"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[3,10]:unexpected-end-tag warning[3,10]:unexpected-end-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"svg path"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[0,11] name=\"g\" svg name[1,2] content[3,11] startTag[0,3]\n  childNodes: Text[10,11] value=\"X\""]}
```
