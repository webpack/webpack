## tokenizes: tokens

```
open[0,3|1,2] open[3,7|4,5|5,6]/ close[7,11|9,10] end=11
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,11] name="a" name[1,2] content[3,7] startTag[0,3] endTag[7,11]
        childNodes: Element[3,11] name="b" name[4,5] content[7,11] startTag[3,7]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[3,7]:non-void-html-element-start-tag-with-trailing-solidus warning[7,11]:adoption-agency-1.3
```

## prints {"mode":"minify"}: code

```
<a><b></b></a>
```

## prints {"xml":true,"mode":"minify","visit":{"fixture":"skipRoot"},"check":{"fixture":"printedAndLog"}}: code

```
<a><b/></a>
```

## prints {"xml":true,"mode":"minify","visit":{"fixture":"skipRoot"},"check":{"fixture":"printedAndLog"}}: check

```
{"asserted":["<a><b/></a>"]}
```

## prints {"xml":true,"mode":"minify","visit":{"fixture":"skipRoot"},"check":{"fixture":"printedAndLog"}}: visits

```
-doc
```

## parses {"entry":"SourceProcessor","options":{"xml":true}}: visits

```
Document[0,0] Element(a)[0,11] Element(b)[3,7] /Element /Element /Document
```
