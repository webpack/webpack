## tokenizes: tokens

```
close[0,11|2,10] open[11,14|12,13] text[14,15] end=15
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[11,15] name="b" name[12,13] content[14,15] startTag[11,14]
        childNodes: Text[14,15] value="x"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-end-tag warning[0,11]:unexpected-end-tag-before-html warning[15,15]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b>x</b>
```

## parses {"options":{"fragmentContext":"noscript","scripting":true},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,15] value="</noscript><b>x"
```

## parses {"options":{"fragmentContext":"noscript","scripting":true},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[0,15] value=\"</noscript><b>x\""]}
```
