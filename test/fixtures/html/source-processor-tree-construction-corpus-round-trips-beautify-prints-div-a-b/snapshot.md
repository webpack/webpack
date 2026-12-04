## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] open[8,11|9,10] open[11,16|12,15] open[16,21|17,20] open[21,26|22,25] open[26,31|27,30] open[31,36|32,35] open[36,41|37,40] open[41,46|42,45] open[46,51|47,50] open[51,56|52,55] open[56,61|57,60] close[61,65|63,64] end=65
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,65] name="div" name[1,4] content[5,65] startTag[0,5]
        childNodes[0]: Element[5,8] name="a" name[6,7] content[8,8] startTag[5,8]
          childNodes: Element[8,11] name="b" name[9,10] content[11,11] startTag[8,11]
        childNodes[1]: Element[0,0] name="b"
          childNodes: Element[11,65] name="div" name[12,15] content[16,65] startTag[11,16]
            childNodes[0]: Element[0,0] name="a"
            childNodes[1]: Element[16,65] name="div" name[17,20] content[21,65] startTag[16,21]
              childNodes[0]: Element[0,0] name="a"
              childNodes[1]: Element[21,65] name="div" name[22,25] content[26,65] startTag[21,26]
                childNodes[0]: Element[0,0] name="a"
                childNodes[1]: Element[26,65] name="div" name[27,30] content[31,65] startTag[26,31]
                  childNodes[0]: Element[0,0] name="a"
                  childNodes[1]: Element[31,65] name="div" name[32,35] content[36,65] startTag[31,36]
                    childNodes[0]: Element[0,0] name="a"
                    childNodes[1]: Element[36,65] name="div" name[37,40] content[41,65] startTag[36,41]
                      childNodes[0]: Element[0,0] name="a"
                      childNodes[1]: Element[41,65] name="div" name[42,45] content[46,65] startTag[41,46]
                        childNodes[0]: Element[0,0] name="a"
                        childNodes[1]: Element[46,65] name="div" name[47,50] content[51,65] startTag[46,51]
                          childNodes: Element[0,0] name="a"
                            childNodes: Element[51,65] name="div" name[52,55] content[56,65] startTag[51,56]
                              childNodes: Element[56,65] name="div" name[57,60] content[61,65] startTag[56,61]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[65,65]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<div><a><b></b></a><b><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a><div><div></div></div></a></div></div></div></div></div></div></div></div></b></div>
```

## prints {"mode":"beautify"}: code

```
<div><a><b></b></a><b><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a><div><div></div></div></a></div></div></div></div></div></div></div></div></b></div>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,65] name="div" name[1,4] content[5,65] startTag[0,5]
        childNodes[0]: Element[5,8] name="a" name[6,7] content[8,8] startTag[5,8]
          childNodes: Element[8,11] name="b" name[9,10] content[11,11] startTag[8,11]
        childNodes[1]: Element[0,0] name="b"
          childNodes: Element[11,65] name="div" name[12,15] content[16,65] startTag[11,16]
            childNodes[0]: Element[0,0] name="a"
            childNodes[1]: Element[16,65] name="div" name[17,20] content[21,65] startTag[16,21]
              childNodes[0]: Element[0,0] name="a"
              childNodes[1]: Element[21,65] name="div" name[22,25] content[26,65] startTag[21,26]
                childNodes[0]: Element[0,0] name="a"
                childNodes[1]: Element[26,65] name="div" name[27,30] content[31,65] startTag[26,31]
                  childNodes[0]: Element[0,0] name="a"
                  childNodes[1]: Element[31,65] name="div" name[32,35] content[36,65] startTag[31,36]
                    childNodes[0]: Element[0,0] name="a"
                    childNodes[1]: Element[36,65] name="div" name[37,40] content[41,65] startTag[36,41]
                      childNodes[0]: Element[0,0] name="a"
                      childNodes[1]: Element[41,65] name="div" name[42,45] content[46,65] startTag[41,46]
                        childNodes[0]: Element[0,0] name="a"
                        childNodes[1]: Element[46,65] name="div" name[47,50] content[51,65] startTag[46,51]
                          childNodes: Element[0,0] name="a"
                            childNodes: Element[51,65] name="div" name[52,55] content[56,65] startTag[51,56]
                              childNodes: Element[56,65] name="div" name[57,60] content[61,65] startTag[56,61]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[61,65]:adoption-agency-1.3 warning[65,65]:expected-closing-tag-but-got-eof
```
