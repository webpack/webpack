## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] attr[19,20|22,23|21,22|23,24]" open[13,26|14,18|24,25]/ open[26,31|27,30] close[31,37|33,36] close[37,46|39,45] open[46,54|47,53] close[54,63|56,62] close[63,69|65,68] end=69
```

## parses: tree

```
Document[0,69]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,69] name="svg" svg name[1,4] content[5,63] startTag[0,5] endTag[63,69]
        childNodes[0]: Element[5,46] name="marker" svg name[6,12] content[13,37] startTag[5,13] endTag[37,46]
          childNodes[0]: Element[13,26] name="path" svg selfClosing name[14,18] content[26,26] startTag[13,26]
            attributes: Attribute[19,24] name="d" value="x" name[19,20] value[22,23]
          childNodes[1]: Element[26,37] name="b-c" svg name[27,30] content[31,31] startTag[26,31] endTag[31,37]
        childNodes[1]: Element[46,63] name="script" svg name[47,53] content[54,54] startTag[46,54] endTag[54,63]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><marker><path d="x" /><b-c></b-c></marker><script></script></svg>
```

## prints {"mode":"minify"}: code

```
<svg><marker><path d=x /><b-c></b-c></marker><script></script></svg>
```

## prints {"mode":"copy"}: code

```
<svg><marker><path d="x"/><b-c></b-c></marker><script></script></svg>
```
