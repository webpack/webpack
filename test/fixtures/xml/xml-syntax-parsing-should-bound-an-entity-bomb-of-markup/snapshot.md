## tokenizes: tokens

```
doctype[0,1551|10,11|-1,-1|-1,-1|13,1549] open[1551,1554|1552,1553] text[1554,1558] close[1558,1562|1560,1561] end=1562
```

## parses: tree

```
length 1149089, sha256 03d6227d549c40cb
Document[0,1562]
  childNodes[0]: Doctype[0,1551] name="r"
  childNodes[1]: Element[1551,1562] name="r" name[1552,1553] content[1554,1558] startTag[1551,1554] endTag[1558,1562]
    childNodes[0]: Elem
…
l3;&l3;&l3;&l3;&l3;&l4;&l4;&l4;&l4;&l4;&l4;&l4;&l4;&l4;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l5;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;"
```

## parses {"check":{"fixture":"childCounts"}}: check

```
{"children":[0,1032],"bounded":true}
```

## prints {"mode":"beautify"}: code

```
length 1562, sha256 7757087936675b5d
<!DOCTYPE r [<!ENTITY m "<m a='xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
&l5;&l5;&l5;&l5;&l5;"><!ENTITY l7 "&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;&l6;"><!ENTITY l8 "&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;&l7;"><!ENTITY l9 "&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;&l8;">]><r>&l9;</r>
```
