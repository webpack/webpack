## tokenizes: tokens

```
open[0,3|1,2] text[3,4] open[4,7|5,6] text[7,8] open[8,11|9,10] text[11,12] close[12,16|14,15] text[16,17] close[17,21|19,20] text[21,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes[0]: Text[3,4] value="a"
        childNodes[1]: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes[0]: Text[7,8] value="b"
          childNodes[1]: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
            childNodes: Text[11,12] value="c"
      childNodes[1]: Element[0,0] name="b"
        childNodes[0]: Element[0,21] name="i"
          childNodes: Text[16,17] value="d"
        childNodes[1]: Text[21,22] value="e"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[12,16]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p>a<b>b<i>c</i></b></p><b><i>d</i>e</b>
```

## parses {"options":{"skip":{"text":true}}}: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,21] name="i"
```

## parses {"options":{"skip":{"text":true,"comments":true}}}: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,21] name="i"
```

## parses {"options":{"skip":{"text":true,"doctype":true}}}: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,21] name="i"
```

## parses {"options":{"skip":{"text":true,"comments":true,"doctype":true}}}: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Element[4,12] name="b" name[5,6] content[7,12] startTag[4,7]
          childNodes: Element[8,12] name="i" name[9,10] content[11,12] startTag[8,11]
      childNodes[1]: Element[0,0] name="b"
        childNodes: Element[0,21] name="i"
```

## prints {"mode":"copy"}: code

```
<p>a<b>b<i>c</p>d</i>e
```
