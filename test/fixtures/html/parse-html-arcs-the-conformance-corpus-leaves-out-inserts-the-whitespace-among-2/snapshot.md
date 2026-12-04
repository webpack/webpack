## tokenizes: tokens

```
text[0,5] end=5
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[0,5] value="a b\tc"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-chars
```

## prints {"mode":"minify"}: code

```
a b	c
```

## parses {"options":{"fragmentContext":"colgroup"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,5] value=" \t"
```

## parses {"options":{"fragmentContext":"colgroup"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,1]:unexpected-char-in-column-group warning[2,3]:unexpected-char-in-column-group warning[4,5]:unexpected-char-in-column-group
```

## parses {"options":{"fragmentContext":"colgroup"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[0,5] value=\" \\t\""]}
```
