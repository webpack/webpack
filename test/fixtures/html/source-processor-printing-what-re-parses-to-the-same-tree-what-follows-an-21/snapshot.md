## tokenizes: tokens

```
open[0,3|1,2] open[3,6|4,5] text[6,7] close[7,11|9,10] close[11,15|13,14] open[15,18|16,17] text[18,19] open[19,30|20,29] text[30,31] end=31
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[3,11] startTag[0,3] endTag[11,15]
        childNodes: Element[3,11] name="b" name[4,5] content[6,7] startTag[3,6] endTag[7,11]
          childNodes: Text[6,7] value="x"
      childNodes[1]: Element[15,31] name="b" name[16,17] content[18,31] startTag[15,18]
        childNodes[0]: Text[18,19] value="y"
        childNodes[1]: Element[19,31] name="plaintext" name[20,29] content[30,31] startTag[19,30]
          childNodes: Text[30,31] value="z"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><b>x</b></p><b>y<plaintext>z
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[3,11] startTag[0,3] endTag[11,15]
        childNodes: Element[3,11] name="b" name[4,5] content[6,7] startTag[3,6] endTag[7,11]
          childNodes: Text[6,7] value="x"
      childNodes[1]: Element[15,31] name="b" name[16,17] content[18,31] startTag[15,18]
        childNodes[0]: Text[18,19] value="y"
        childNodes[1]: Element[19,31] name="plaintext" name[20,29] content[30,31] startTag[19,30]
          childNodes: Text[30,31] value="z"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[31,31]:expected-closing-tag-but-got-eof
```
