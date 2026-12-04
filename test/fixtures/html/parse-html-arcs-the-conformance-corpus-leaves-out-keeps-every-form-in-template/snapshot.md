## tokenizes: tokens

```
open[0,7|1,6] open[7,13|8,12] open[13,19|14,18] end=19
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="table" name[1,6] content[7,19] startTag[0,7]
        childNodes: Element[7,13] name="form" name[8,12] content[13,13] startTag[7,13]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,13]:unexpected-form-in-table warning[13,19]:unexpected-form-in-table warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<table><form></form></table>
```

## parses {"options":{"fragmentContext":"template"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,19] name="table" name[1,6] content[7,19] startTag[0,7]
      childNodes[0]: Element[7,13] name="form" name[8,12] content[13,13] startTag[7,13]
      childNodes[1]: Element[13,19] name="form" name[14,18] content[19,19] startTag[13,19]
```

## parses {"options":{"fragmentContext":"template"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[7,13]:unexpected-form-in-table warning[13,19]:unexpected-form-in-table
```

## parses {"options":{"fragmentContext":"template"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[0,19] name=\"table\" name[1,6] content[7,19] startTag[0,7]\n  childNodes[0]: Element[7,13] name=\"form\" name[8,12] content[13,13] startTag[7,13]\n  childNodes[1]: Element[13,19] name=\"form\" name[14,18] content[19,19] startTag[13,19]"]}
```
