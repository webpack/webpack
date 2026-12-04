## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] open[13,17|14,16] open[17,24|18,23] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,24] name="math" mathml name[1,5] content[6,24] startTag[0,6]
        childNodes: Element[6,24] name="thead" mathml name[7,12] content[13,24] startTag[6,13]
          childNodes: Element[13,24] name="mo" mathml name[14,16] content[17,24] startTag[13,17]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[17,24]:unexpected-start-tag-ignored warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<math><thead><mo></mo></thead></math>
```

## parses {"options":{"fragmentContext":"thead"},"check":{"fixture":"fragmentTree"}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes: Element[0,24] name="math" mathml name[1,5] content[6,24] startTag[0,6]
      childNodes: Element[6,24] name="thead" mathml name[7,12] content[13,24] startTag[6,13]
        childNodes: Element[13,24] name="mo" mathml name[14,16] content[17,24] startTag[13,17]
```

## parses {"options":{"fragmentContext":"thead"},"check":{"fixture":"fragmentTree"}}: errors

```
warning[0,6]:unexpected-start-tag-implies-table-voodoo warning[17,24]:unexpected-start-tag warning[24,24]:expected-closing-tag-but-got-eof
```

## parses {"options":{"fragmentContext":"thead"},"check":{"fixture":"fragmentTree"}}: check

```
{"asserted":["childNodes: Element[0,24] name=\"math\" mathml name[1,5] content[6,24] startTag[0,6]\n  childNodes: Element[6,24] name=\"thead\" mathml name[7,12] content[13,24] startTag[6,13]\n    childNodes: Element[13,24] name=\"mo\" mathml name[14,16] content[17,24] startTag[13,17]"]}
```
