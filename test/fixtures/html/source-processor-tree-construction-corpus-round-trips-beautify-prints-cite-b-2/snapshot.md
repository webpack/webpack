## tokenizes: tokens

```
open[0,6|1,5] open[6,9|7,8] open[9,15|10,14] open[15,18|16,17] open[18,24|19,23] open[24,27|25,26] open[27,33|28,32] open[33,36|34,35] close[36,40|38,39] close[40,47|42,46] close[47,51|49,50] close[51,58|53,57] close[58,62|60,61] close[62,69|64,68] close[69,73|71,72] open[73,76|74,75] open[76,79|77,78] open[79,84|80,83] open[84,87|85,86] text[87,88] close[88,92|90,91] text[92,96] close[96,102|98,101] close[102,106|104,105] close[106,110|108,109] close[110,117|112,116] end=117
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,117] name="cite" name[1,5] content[6,110] startTag[0,6] endTag[110,117]
        childNodes[0]: Element[6,73] name="b" name[7,8] content[9,69] startTag[6,9] endTag[69,73]
          childNodes: Element[9,69] name="cite" name[10,14] content[15,62] startTag[9,15] endTag[62,69]
            childNodes: Element[15,62] name="i" name[16,17] content[18,58] startTag[15,18] endTag[58,62]
              childNodes: Element[18,58] name="cite" name[19,23] content[24,51] startTag[18,24] endTag[51,58]
                childNodes: Element[24,51] name="i" name[25,26] content[27,47] startTag[24,27] endTag[47,51]
                  childNodes: Element[27,47] name="cite" name[28,32] content[33,40] startTag[27,33] endTag[40,47]
                    childNodes: Element[33,40] name="i" name[34,35] content[36,36] startTag[33,36] endTag[36,40]
        childNodes[1]: Element[73,110] name="i" name[74,75] content[76,106] startTag[73,76] endTag[106,110]
          childNodes: Element[76,106] name="i" name[77,78] content[79,102] startTag[76,79] endTag[102,106]
            childNodes: Element[79,102] name="div" name[80,83] content[84,96] startTag[79,84] endTag[96,102]
              childNodes[0]: Element[84,92] name="b" name[85,86] content[87,88] startTag[84,87] endTag[88,92]
                childNodes: Text[87,88] value="X"
              childNodes[1]: Text[92,96] value="TEST"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<cite><b><cite><i><cite><i><cite><i></i></cite></i></cite></i></cite></b><i><i><div><b>X</b>TEST</div></i></i></cite>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,117] name="cite" name[1,5] content[6,110] startTag[0,6] endTag[110,117]
        childNodes[0]: Element[6,73] name="b" name[7,8] content[9,69] startTag[6,9] endTag[69,73]
          childNodes: Element[9,69] name="cite" name[10,14] content[15,62] startTag[9,15] endTag[62,69]
            childNodes: Element[15,62] name="i" name[16,17] content[18,58] startTag[15,18] endTag[58,62]
              childNodes: Element[18,58] name="cite" name[19,23] content[24,51] startTag[18,24] endTag[51,58]
                childNodes: Element[24,51] name="i" name[25,26] content[27,47] startTag[24,27] endTag[47,51]
                  childNodes: Element[27,47] name="cite" name[28,32] content[33,40] startTag[27,33] endTag[40,47]
                    childNodes: Element[33,40] name="i" name[34,35] content[36,36] startTag[33,36] endTag[36,40]
        childNodes[1]: Element[73,110] name="i" name[74,75] content[76,106] startTag[73,76] endTag[106,110]
          childNodes: Element[76,106] name="i" name[77,78] content[79,102] startTag[76,79] endTag[102,106]
            childNodes: Element[79,102] name="div" name[80,83] content[84,96] startTag[79,84] endTag[96,102]
              childNodes[0]: Element[84,92] name="b" name[85,86] content[87,88] startTag[84,87] endTag[88,92]
                childNodes: Text[87,88] value="X"
              childNodes[1]: Text[92,96] value="TEST"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
