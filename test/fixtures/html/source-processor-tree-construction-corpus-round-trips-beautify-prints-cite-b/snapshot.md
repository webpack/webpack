## tokenizes: tokens

```
open[0,6|1,5] open[6,9|7,8] open[9,15|10,14] open[15,18|16,17] open[18,24|19,23] open[24,27|25,26] open[27,33|28,32] open[33,36|34,35] open[36,41|37,40] text[41,42] close[42,46|44,45] text[46,50] end=50
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="cite" name[1,5] content[6,50] startTag[0,6]
        childNodes[0]: Element[6,9] name="b" name[7,8] content[9,9] startTag[6,9]
          childNodes: Element[9,15] name="cite" name[10,14] content[15,15] startTag[9,15]
            childNodes: Element[15,18] name="i" name[16,17] content[18,18] startTag[15,18]
              childNodes: Element[18,24] name="cite" name[19,23] content[24,24] startTag[18,24]
                childNodes: Element[24,27] name="i" name[25,26] content[27,27] startTag[24,27]
                  childNodes: Element[27,33] name="cite" name[28,32] content[33,33] startTag[27,33]
                    childNodes: Element[33,36] name="i" name[34,35] content[36,36] startTag[33,36]
        childNodes[1]: Element[0,0] name="i"
          childNodes: Element[0,0] name="i"
            childNodes: Element[36,50] name="div" name[37,40] content[41,50] startTag[36,41]
              childNodes[0]: Element[0,46] name="b"
                childNodes: Text[41,42] value="X"
              childNodes[1]: Text[46,50] value="TEST"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[42,46]:adoption-agency-1.3 warning[50,50]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<cite><b><cite><i><cite><i><cite><i></i></cite></i></cite></i></cite></b><i><i><div><b>X</b>TEST</div></i></i></cite>
```

## prints {"mode":"beautify"}: code

```
<cite><b><cite><i><cite><i><cite><i></i></cite></i></cite></i></cite></b><i><i><div><b>X</b>TEST</div></i></i></cite>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,50] name="cite" name[1,5] content[6,50] startTag[0,6]
        childNodes[0]: Element[6,9] name="b" name[7,8] content[9,9] startTag[6,9]
          childNodes: Element[9,15] name="cite" name[10,14] content[15,15] startTag[9,15]
            childNodes: Element[15,18] name="i" name[16,17] content[18,18] startTag[15,18]
              childNodes: Element[18,24] name="cite" name[19,23] content[24,24] startTag[18,24]
                childNodes: Element[24,27] name="i" name[25,26] content[27,27] startTag[24,27]
                  childNodes: Element[27,33] name="cite" name[28,32] content[33,33] startTag[27,33]
                    childNodes: Element[33,36] name="i" name[34,35] content[36,36] startTag[33,36]
        childNodes[1]: Element[0,0] name="i"
          childNodes: Element[0,0] name="i"
            childNodes: Element[36,50] name="div" name[37,40] content[41,50] startTag[36,41]
              childNodes[0]: Element[0,46] name="b"
                childNodes: Text[41,42] value="X"
              childNodes[1]: Text[46,50] value="TEST"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[42,46]:adoption-agency-1.3 warning[50,50]:expected-closing-tag-but-got-eof
```
