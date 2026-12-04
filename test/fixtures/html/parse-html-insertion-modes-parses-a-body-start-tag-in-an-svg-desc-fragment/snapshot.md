## tokenizes: tokens

```
open[0,6|1,5] text[6,7] end=7
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,7] name="body" name[1,5] content[6,7] startTag[0,6]
      childNodes: Text[6,7] value="X"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body>X</body>
```

## parses {"options":{"fragmentContext":"svg desc"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[6,7] value="X"
```

## parses {"options":{"fragmentContext":"svg desc"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,6]:unexpected-start-tag
```

## parses {"options":{"fragmentContext":"svg desc"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[6,7] value=\"X\""]}
```
