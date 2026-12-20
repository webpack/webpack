## tokenizes: tokens

```
open[0,7|1,6] text[7,22] close[22,30|24,29] open[30,40|31,39] text[40,49] close[49,60|51,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
        childNodes: Text[7,22] value="page & more"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
        childNodes: Text[40,49] value="form\ntext"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<title>page &amp; more</title><textarea>form
text</textarea>
```

## prints {"mode":"minify"}: code

```
<title>page & more</title><textarea>form
text</textarea>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,30] name="title" name[1,6] content[7,22] startTag[0,7] endTag[22,30]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[30,60] name="textarea" name[31,39] content[40,49] startTag[30,40] endTag[49,60]
```
