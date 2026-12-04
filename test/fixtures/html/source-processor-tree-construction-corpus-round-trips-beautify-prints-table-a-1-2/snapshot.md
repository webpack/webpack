## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] open[8,11|9,10] open[11,14|12,13] text[14,15] close[15,19|17,18] text[19,20] close[20,24|22,23] open[24,31|25,30] close[31,39|33,38] end=39
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="a" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[8,24] name="p" name[9,10] content[11,20] startTag[8,11] endTag[20,24]
        childNodes[0]: Element[11,19] name="a" name[12,13] content[14,15] startTag[11,14] endTag[15,19]
          childNodes: Text[14,15] value="2"
        childNodes[1]: Text[19,20] value="3"
      childNodes[2]: Element[24,39] name="table" name[25,30] content[31,31] startTag[24,31] endTag[31,39]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<a>1</a><p><a>2</a>3</p><table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="a" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="1"
      childNodes[1]: Element[8,24] name="p" name[9,10] content[11,20] startTag[8,11] endTag[20,24]
        childNodes[0]: Element[11,19] name="a" name[12,13] content[14,15] startTag[11,14] endTag[15,19]
          childNodes: Text[14,15] value="2"
        childNodes[1]: Text[19,20] value="3"
      childNodes[2]: Element[24,39] name="table" name[25,30] content[31,31] startTag[24,31] endTag[31,39]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```
