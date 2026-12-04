## tokenizes: tokens

```
length 245900, sha256 df06e13b35948473
open[0,3|1,2] attr[6,7|9,9|8,9|9,10]" attr[11,12|14,15|13,14|15,16]" attr[17,18|20,20|19,20|20,21]" attr[22,23|25,25|24,25|25,26]" attr[27,28|30,30|29,30|30,31]" attr[32,33|35,36|34,35|36,37]" open[3,
…
744,27745|27781,27782]/ text[27783,127783] attr[127786,127787|127789,127790|127788,127789|127790,127791]" open[127783,127793|127784,127785|127791,127792]/ close[127793,127797|127795,127796] end=127797
```

## parses: tree

```
length 569135, sha256 6a42d45af7cf4abb
Document[0,127797]
  childNodes: Element[0,127797] name="r" name[1,2] content[3,127793] startTag[0,3] endTag[127793,127797]
    childNodes[0]: Element[3,39] name="a" selfClosing name[4,5] content[39,3
…
3,127793] name="z" selfClosing name[127784,127785] content[127793,127793] startTag[127783,127793]
      attributes: Attribute[127786,127791] name="y" value="1" name[127786,127787] value[127789,127790]
```

## prints {"xml":true,"mode":"minify"}: code

```
length 127797, sha256 edd11dfd24e7556f
<r><a b="" c="0" d="" e="" f="" g="0"/><a b="" c="1" d="" e="" f="" g="1"/><a b="" c="2" d="" e="" f="" g="2"/><a b="" c="3" d="" e="" f="" g="3"/><a b="" c="4" d="" e="" f="" g="4"/><a b="" c="5" d="
…
tttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttttt<z y="1"/></r>
```
