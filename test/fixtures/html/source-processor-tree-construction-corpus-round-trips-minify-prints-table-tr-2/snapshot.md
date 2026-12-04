## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,15|12,14] close[15,23|17,22] open[23,26|24,25] close[26,33|28,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="br" selfClosing name[1,3] content[4,4] startTag[0,4]
      childNodes[1]: Element[4,23] name="table" name[5,10] content[11,15] startTag[4,11] endTag[15,23]
        childNodes: Element[11,15] name="tbody" name[12,14] content[15,15]
          childNodes: Element[11,15] name="tr" name[12,14] content[15,15] startTag[11,15]
      childNodes[2]: Element[23,33] name="p" name[24,25] content[26,33] startTag[23,26]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<br><table><tr></table><p></html>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="br" selfClosing name[1,3] content[4,4] startTag[0,4]
      childNodes[1]: Element[4,23] name="table" name[5,10] content[11,15] startTag[4,11] endTag[15,23]
        childNodes: Element[11,15] name="tbody" name[12,14] content[15,15]
          childNodes: Element[11,15] name="tr" name[12,14] content[15,15] startTag[11,15]
      childNodes[2]: Element[23,33] name="p" name[24,25] content[26,33] startTag[23,26]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```
