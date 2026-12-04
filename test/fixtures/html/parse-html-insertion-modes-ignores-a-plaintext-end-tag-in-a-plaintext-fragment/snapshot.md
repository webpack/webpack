## tokenizes: tokens

```
close[0,12|2,11] end=12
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
warning[0,12]:expected-doctype-but-got-end-tag warning[0,12]:unexpected-end-tag-before-html
```

## parses {"options":{"fragmentContext":"plaintext"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Text[0,12] value="</plaintext>"
```

## parses {"options":{"fragmentContext":"plaintext"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Text[0,12] value=\"</plaintext>\""]}
```
