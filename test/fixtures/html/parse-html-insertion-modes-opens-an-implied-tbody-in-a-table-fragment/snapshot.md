## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] end=11
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="table" name[1,6] content[7,11] startTag[0,7]
        childNodes: Element[7,11] name="tbody" name[8,10] content[11,11]
          childNodes: Element[7,11] name="tr" name[8,10] content[11,11] startTag[7,11]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[11,11]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><tr></table>
```

## parses {"options":{"fragmentContext":"table"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[7,11] name="tbody" name[8,10] content[11,11]
      childNodes: Element[7,11] name="tr" name[8,10] content[11,11] startTag[7,11]
```

## parses {"options":{"fragmentContext":"table"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,7]:unexpected-start-tag-implies-end-tag
```

## parses {"options":{"fragmentContext":"table"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[7,11] name=\"tbody\" name[8,10] content[11,11]\n  childNodes: Element[7,11] name=\"tr\" name[8,10] content[11,11] startTag[7,11]"]}
```
