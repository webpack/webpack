## tokenizes: tokens

```
close[0,8|2,7] close[8,16|10,15] close[16,24|18,23] open[24,28|25,27] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-end-tag warning[0,8]:unexpected-end-tag-before-html warning[8,16]:unexpected-end-tag-before-html warning[16,24]:unexpected-end-tag-before-html warning[24,28]:unexpected-start-tag-ignored
```

## parses {"options":{"fragmentContext":"tr"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[24,28] name="td" name[25,27] content[28,28] startTag[24,28]
```

## parses {"options":{"fragmentContext":"tr"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,8]:unexpected-end-tag warning[8,16]:unexpected-end-tag warning[16,24]:unexpected-end-tag
```

## parses {"options":{"fragmentContext":"tr"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[24,28] name=\"td\" name[25,27] content[28,28] startTag[24,28]"]}
```
