## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] text[16,17] close[17,26|19,25] close[26,35|28,34] open[35,43|36,42] text[43,44] open[44,52|45,51] open[52,60|53,59] text[60,61] close[61,70|63,69] close[70,79|72,78] close[79,88|81,87] open[88,96|89,95] text[96,97] open[97,105|98,104] open[105,113|106,112] text[113,114] close[114,123|116,122] close[123,132|125,131] close[132,141|134,140] open[141,149|142,148] text[149,150] open[150,158|151,157] open[158,166|159,165] text[166,167] close[167,176|169,175] close[176,185|178,184] close[185,194|187,193] end=194
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,35] name="select" name[1,7] content[8,26] startTag[0,8] endTag[26,35]
        childNodes: Element[8,26] name="option" name[9,15] content[16,17] startTag[8,16] endTag[17,26]
          childNodes: Text[16,17] value="A"
      childNodes[1]: Element[35,88] name="option" name[36,42] content[43,79] startTag[35,43] endTag[79,88]
        childNodes[0]: Text[43,44] value="B"
        childNodes[1]: Element[44,79] name="select" name[45,51] content[52,70] startTag[44,52] endTag[70,79]
          childNodes: Element[52,70] name="option" name[53,59] content[60,61] startTag[52,60] endTag[61,70]
            childNodes: Text[60,61] value="C"
      childNodes[2]: Element[88,141] name="option" name[89,95] content[96,132] startTag[88,96] endTag[132,141]
        childNodes[0]: Text[96,97] value="D"
        childNodes[1]: Element[97,132] name="select" name[98,104] content[105,123] startTag[97,105] endTag[123,132]
          childNodes: Element[105,123] name="option" name[106,112] content[113,114] startTag[105,113] endTag[114,123]
            childNodes: Text[113,114] value="E"
      childNodes[3]: Element[141,194] name="option" name[142,148] content[149,185] startTag[141,149] endTag[185,194]
        childNodes[0]: Text[149,150] value="F"
        childNodes[1]: Element[150,185] name="select" name[151,157] content[158,176] startTag[150,158] endTag[176,185]
          childNodes: Element[158,176] name="option" name[159,165] content[166,167] startTag[158,166] endTag[167,176]
            childNodes: Text[166,167] value="G"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<select><option>A</select><option>B<select><option>C</select><option>D<select><option>E</select><option>F<select><option>G</select>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,35] name="select" name[1,7] content[8,26] startTag[0,8] endTag[26,35]
        childNodes: Element[8,26] name="option" name[9,15] content[16,17] startTag[8,16] endTag[17,26]
          childNodes: Text[16,17] value="A"
      childNodes[1]: Element[35,88] name="option" name[36,42] content[43,79] startTag[35,43] endTag[79,88]
        childNodes[0]: Text[43,44] value="B"
        childNodes[1]: Element[44,79] name="select" name[45,51] content[52,70] startTag[44,52] endTag[70,79]
          childNodes: Element[52,70] name="option" name[53,59] content[60,61] startTag[52,60] endTag[61,70]
            childNodes: Text[60,61] value="C"
      childNodes[2]: Element[88,141] name="option" name[89,95] content[96,132] startTag[88,96] endTag[132,141]
        childNodes[0]: Text[96,97] value="D"
        childNodes[1]: Element[97,132] name="select" name[98,104] content[105,123] startTag[97,105] endTag[123,132]
          childNodes: Element[105,123] name="option" name[106,112] content[113,114] startTag[105,113] endTag[114,123]
            childNodes: Text[113,114] value="E"
      childNodes[3]: Element[141,194] name="option" name[142,148] content[149,185] startTag[141,149] endTag[185,194]
        childNodes[0]: Text[149,150] value="F"
        childNodes[1]: Element[150,185] name="select" name[151,157] content[158,176] startTag[150,158] endTag[176,185]
          childNodes: Element[158,176] name="option" name[159,165] content[166,167] startTag[158,166] endTag[167,176]
            childNodes: Text[166,167] value="G"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```
