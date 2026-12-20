## tokenizes: tokens

```
open[0,7|1,6] open[7,11|8,10] open[11,15|12,14] text[15,21] close[21,26|23,25] close[26,31|28,30] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
              childNodes: Text[15,21] value="quirks"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><tr><td>quirks</td></tr></table>
```

## prints {"mode":"minify"}: code

```
<table><tr><td>quirks</table>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="table" name[1,6] content[7,31] startTag[0,7] endTag[31,39]
        childNodes: Element[7,31] name="tbody" name[8,10] content[11,31]
          childNodes: Element[7,26] name="tr" name[8,10] content[11,26] startTag[7,11]
            childNodes: Element[11,26] name="td" name[12,14] content[15,21] startTag[11,15] endTag[21,26]
```
