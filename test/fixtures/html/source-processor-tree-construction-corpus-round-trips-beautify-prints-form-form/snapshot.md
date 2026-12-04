## tokenizes: tokens

```
open[0,6|1,5] open[6,12|7,11] end=12
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,12] name="form" name[1,5] content[6,12] startTag[0,6]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[6,12]:unexpected-start-tag warning[12,12]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<form></form>
```

## prints {"mode":"beautify","fragmentContext":"template"}: code

```
<form><form></form></form>
```

## parses {"options":{"fragmentContext":"template","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,12] name="form" name[1,5] content[6,12] startTag[0,6]
      childNodes: Element[6,12] name="form" name[7,11] content[12,12] startTag[6,12]
```

## parses {"options":{"fragmentContext":"template"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,12] name="form" name[1,5] content[6,12] startTag[0,6]
      childNodes: Element[6,12] name="form" name[7,11] content[12,12] startTag[6,12]
```

## parses {"options":{"fragmentContext":"template"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[0,12] name=\"form\" name[1,5] content[6,12] startTag[0,6]\n  childNodes: Element[6,12] name=\"form\" name[7,11] content[12,12] startTag[6,12]"]}
```
