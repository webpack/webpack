## tokenizes: tokens

```
close[0,10|2,9] open[10,15|11,14] end=15
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[10,15] name="div" name[11,14] content[15,15] startTag[10,15]
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-end-tag warning[0,10]:unexpected-end-tag-before-html warning[15,15]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<div></div>
```

## parses {"options":{"fragmentContext":"caption"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[10,15] name="div" name[11,14] content[15,15] startTag[10,15]
```

## parses {"options":{"fragmentContext":"caption"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,10]:unexpected-end-tag warning[15,15]:expected-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"caption"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[10,15] name=\"div\" name[11,14] content[15,15] startTag[10,15]"]}
```
