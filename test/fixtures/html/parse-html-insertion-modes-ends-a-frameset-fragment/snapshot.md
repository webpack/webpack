## tokenizes: tokens

```
close[0,11|2,10] open[11,18|12,17] end=18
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
warning[0,11]:expected-doctype-but-got-end-tag warning[0,11]:unexpected-end-tag-before-html warning[11,18]:unexpected-start-tag-ignored
```

## parses {"options":{"fragmentContext":"frameset"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[11,18] name="frame" selfClosing name[12,17] content[18,18] startTag[11,18]
```

## parses {"options":{"fragmentContext":"frameset"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,11]:unexpected-frameset-in-frameset-innerhtml
```

## parses {"options":{"fragmentContext":"frameset"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[11,18] name=\"frame\" selfClosing name[12,17] content[18,18] startTag[11,18]"]}
```
