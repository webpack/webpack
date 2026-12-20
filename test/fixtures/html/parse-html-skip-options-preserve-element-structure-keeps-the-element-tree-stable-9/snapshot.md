## tokenizes: tokens

```
open[0,6|1,5] text[6,10] open[10,14|11,13] text[14,18] close[18,23|20,22] close[23,30|25,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="ruby" name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes[0]: Text[6,10] value="base"
        childNodes[1]: Element[10,23] name="rt" name[11,13] content[14,18] startTag[10,14] endTag[18,23]
          childNodes: Text[14,18] value="anno"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ruby>base<rt>anno</rt></ruby>
```

## prints {"mode":"minify"}: code

```
<ruby>base<rt>anno</ruby>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="ruby" name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[10,23] name="rt" name[11,13] content[14,18] startTag[10,14] endTag[18,23]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="ruby" name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[10,23] name="rt" name[11,13] content[14,18] startTag[10,14] endTag[18,23]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="ruby" name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[10,23] name="rt" name[11,13] content[14,18] startTag[10,14] endTag[18,23]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="ruby" name[1,5] content[6,23] startTag[0,6] endTag[23,30]
        childNodes: Element[10,23] name="rt" name[11,13] content[14,18] startTag[10,14] endTag[18,23]
```
