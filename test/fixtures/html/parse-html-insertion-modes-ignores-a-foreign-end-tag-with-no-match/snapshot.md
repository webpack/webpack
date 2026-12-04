## tokenizes: tokens

```
close[0,7|2,6] text[7,8] end=8
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[7,8] value="X"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[0,7]:unexpected-end-tag-before-html
```

## prints {"mode":"minify"}: code

```
X
```

## parses {"options":{"fragmentContext":"svg path"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[7,8] value="X"
```

## parses {"options":{"fragmentContext":"svg path"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,7]:unexpected-end-tag
```

## parses {"options":{"fragmentContext":"svg path"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[7,8] value=\"X\""]}
```
