## tokenizes: tokens

```
open[0,5|1,4] close[5,11|7,10] open[11,18|12,17] open[18,22|19,21] open[22,26|23,25] close[26,31|28,30] close[31,36|33,35] close[36,44|38,43] end=44
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="div" name[1,4] content[5,5] startTag[0,5] endTag[5,11]
      childNodes[1]: Element[11,44] name="table" name[12,17] content[18,36] startTag[11,18] endTag[36,44]
        childNodes: Element[18,36] name="tbody" name[19,21] content[22,36]
          childNodes: Element[18,31] name="tr" name[19,21] content[22,31] startTag[18,22]
            childNodes: Element[22,31] name="td" name[23,25] content[26,26] startTag[22,26] endTag[26,31]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div></div><table><tr><td></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,11] name="div" name[1,4] content[5,5] startTag[0,5] endTag[5,11]
      childNodes[1]: Element[11,44] name="table" name[12,17] content[18,36] startTag[11,18] endTag[36,44]
        childNodes: Element[18,36] name="tbody" name[19,21] content[22,36]
          childNodes: Element[18,31] name="tr" name[19,21] content[22,31] startTag[18,22]
            childNodes: Element[22,31] name="td" name[23,25] content[26,26] startTag[22,26] endTag[26,31]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
