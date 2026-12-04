## tokenizes: tokens

```
open[0,6|1,5] open[6,15|7,14] close[15,25|17,24] open[25,32|26,31] close[32,40|34,39] close[40,47|42,46] open[47,53|48,52] close[53,60|55,59] end=60
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,47] name="nobr" name[1,5] content[6,40] startTag[0,6] endTag[40,47]
        childNodes[0]: Element[6,25] name="marquee" name[7,14] content[15,15] startTag[6,15] endTag[15,25]
        childNodes[1]: Element[25,40] name="table" name[26,31] content[32,32] startTag[25,32] endTag[32,40]
      childNodes[1]: Element[47,60] name="nobr" name[48,52] content[53,53] startTag[47,53] endTag[53,60]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<nobr><marquee></marquee><table></table></nobr><nobr></nobr>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,47] name="nobr" name[1,5] content[6,40] startTag[0,6] endTag[40,47]
        childNodes[0]: Element[6,25] name="marquee" name[7,14] content[15,15] startTag[6,15] endTag[15,25]
        childNodes[1]: Element[25,40] name="table" name[26,31] content[32,32] startTag[25,32] endTag[32,40]
      childNodes[1]: Element[47,60] name="nobr" name[48,52] content[53,53] startTag[47,53] endTag[53,60]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
