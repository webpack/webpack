## tokenizes: tokens

```
open[0,6|1,5] open[6,13|7,12] text[13,14] open[14,22|15,21] text[22,23] close[23,30|25,29] text[30,35] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes[0]: Text[13,14] value="t"
          childNodes[1]: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
            childNodes: Text[22,23] value="g"
      childNodes[1]: Text[30,35] value="after"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[23,30]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<math><mtext>t<mglyph>g</mglyph></mtext></math>after
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="math" mathml name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[6,23] name="mtext" mathml name[7,12] content[13,23] startTag[6,13]
          childNodes: Element[14,23] name="mglyph" mathml name[15,21] content[22,23] startTag[14,22]
```

## prints {"mode":"copy"}: code

```
<math><mtext>t<mglyph>g</math>after
```
