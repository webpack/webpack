## tokenizes: tokens

```
text[0,1] open[1,8|2,7] text[8,12] open[12,16|13,15] open[16,20|17,19] warning[21,22]:unexpected-null-character text[20,23] close[23,28|25,27] close[28,33|30,32] close[33,41|35,40] text[41,42] end=42
```

## parses: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,1] value="a"
      childNodes[1]: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes[0]: Text[8,12] value="\n  "
        childNodes[1]: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
              childNodes: Text[20,23] value="bc"
      childNodes[2]: Text[41,42] value="d"
```

## parses: errors

```
warning[0,1]:expected-doctype-but-got-chars warning[21,22]:unexpected-null-character warning[21,22]:invalid-codepoint
```

## prints {"mode":"beautify"}: code

```
a<table>
  <tr><td>bc</td></tr></table>d
```

## prints {"mode":"minify"}: code

```
a<table>
  <tr><td>bc</table>d
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,42]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[1,41] name="table" name[2,7] content[8,33] startTag[1,8] endTag[33,41]
        childNodes: Element[12,33] name="tbody" name[13,15] content[16,33]
          childNodes: Element[12,28] name="tr" name[13,15] content[16,28] startTag[12,16]
            childNodes: Element[16,28] name="td" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
```

## prints {"mode":"copy"}: code

```
"a<table>\r\n  <tr><td>b\u0000c</td></tr></table>d"
```
