## tokenizes: tokens

```
open[0,3|1,2] open[3,7|4,6] open[7,12|8,11] open[12,17|13,16] open[17,22|18,21] close[22,28|24,27] close[28,34|30,33] close[34,40|36,39] close[40,45|42,44] close[45,49|47,48] open[49,56|50,55] open[56,59|57,58] close[59,63|61,62] close[63,71|65,70] end=71
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,49] name="b" name[1,2] content[3,45] startTag[0,3] endTag[45,49]
        childNodes: Element[3,45] name="em" name[4,6] content[7,40] startTag[3,7] endTag[40,45]
          childNodes: Element[7,40] name="foo" name[8,11] content[12,34] startTag[7,12] endTag[34,40]
            childNodes: Element[12,34] name="foo" name[13,16] content[17,28] startTag[12,17] endTag[28,34]
              childNodes: Element[17,28] name="foo" name[18,21] content[22,22] startTag[17,22] endTag[22,28]
      childNodes[1]: Element[49,71] name="aside" name[50,55] content[56,63] startTag[49,56] endTag[63,71]
        childNodes: Element[56,63] name="b" name[57,58] content[59,59] startTag[56,59] endTag[59,63]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<b><em><foo><foo><foo></foo></foo></foo></em></b><aside><b></b></aside>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,49] name="b" name[1,2] content[3,45] startTag[0,3] endTag[45,49]
        childNodes: Element[3,45] name="em" name[4,6] content[7,40] startTag[3,7] endTag[40,45]
          childNodes: Element[7,40] name="foo" name[8,11] content[12,34] startTag[7,12] endTag[34,40]
            childNodes: Element[12,34] name="foo" name[13,16] content[17,28] startTag[12,17] endTag[28,34]
              childNodes: Element[17,28] name="foo" name[18,21] content[22,22] startTag[17,22] endTag[22,28]
      childNodes[1]: Element[49,71] name="aside" name[50,55] content[56,63] startTag[49,56] endTag[63,71]
        childNodes: Element[56,63] name="b" name[57,58] content[59,59] startTag[56,59] endTag[59,63]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```
