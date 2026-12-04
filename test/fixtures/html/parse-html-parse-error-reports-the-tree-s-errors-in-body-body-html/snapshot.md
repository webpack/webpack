## tokenizes: tokens

```
open[0,6|1,5] close[6,13|8,12] close[13,20|15,19] end=20
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,20] name="body" name[1,5] content[6,20] startTag[0,6]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<body></body></html>
```

## parses {"options":{"fragmentContext":"html"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,20] name="body" name[1,5] content[6,20] startTag[0,6]
```

## parses {"options":{"fragmentContext":"html"}}: errors

```
warning[13,20]:unexpected-end-tag-after-body-innerhtml
```

## parses {"options":{"fragmentContext":"html"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,20] name="body" name[1,5] content[6,20] startTag[0,6]
```

## parses {"options":{"fragmentContext":"html"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[13,20]:unexpected-end-tag-after-body-innerhtml
```

## parses {"options":{"fragmentContext":"html"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes[0]: Element[0,0] name=\"head\"\nchildNodes[1]: Element[0,20] name=\"body\" name[1,5] content[6,20] startTag[0,6]"]}
```
