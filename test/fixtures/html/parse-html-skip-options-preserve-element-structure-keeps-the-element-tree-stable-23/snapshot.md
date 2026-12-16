## tokenizes: tokens

```
open[0,5|1,4] text[5,15] close[15,21|17,20] text[21,32] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
        childNodes: Text[5,15] value="  "
      childNodes[1]: Text[21,32] value="plain  text"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div>&#32;&#32;</div>plain  text
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
```

## prints {"mode":"copy"}: code

```
<div>&#32;&#32;</div>plain  text
```
