## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] text[6,7] close[7,11|9,10] text[11,12] open[12,23|13,22] text[23,24] end=24
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="p" name[1,2] content[3,7] startTag[0,3] endTag[7,11]
        childNodes: Element[3,7] name="b" name[4,5] content[6,7] startTag[3,6]
          childNodes: Text[6,7] value="x"
      childNodes[1]: Element[0,0] name="b"
        childNodes[0]: Text[11,12] value="y"
        childNodes[1]: Element[12,24] name="plaintext" name[13,22] content[23,24] startTag[12,23]
          childNodes: Text[23,24] value="z"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-end-tag warning[24,24]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><b>x</b></p><b>y<plaintext>z
```

## prints {"mode":"beautify"}: code

```
<p><b>x</b></p><b>y<plaintext>z
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<p><b>x</b></p><b>y<plaintext>z
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="p" name[1,2] content[3,7] startTag[0,3] endTag[7,11]
        childNodes: Element[3,7] name="b" name[4,5] content[6,7] startTag[3,6]
          childNodes: Text[6,7] value="x"
      childNodes[1]: Element[0,0] name="b"
        childNodes[0]: Text[11,12] value="y"
        childNodes[1]: Element[12,24] name="plaintext" name[13,22] content[23,24] startTag[12,23]
          childNodes: Text[23,24] value="z"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[7,11]:unexpected-end-tag warning[24,24]:expected-closing-tag-but-got-eof
```
