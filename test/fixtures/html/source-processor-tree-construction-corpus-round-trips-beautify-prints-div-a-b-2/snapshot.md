## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] open[8,11|9,10] close[11,15|13,14] close[15,19|17,18] open[19,22|20,21] open[22,27|23,26] open[27,30|28,29] close[30,34|32,33] open[34,39|35,38] open[39,42|40,41] close[42,46|44,45] open[46,51|47,50] open[51,54|52,53] close[54,58|56,57] open[58,63|59,62] open[63,66|64,65] close[66,70|68,69] open[70,75|71,74] open[75,78|76,77] close[78,82|80,81] open[82,87|83,86] open[87,90|88,89] close[90,94|92,93] open[94,99|95,98] open[99,102|100,101] close[102,106|104,105] open[106,111|107,110] open[111,114|112,113] open[114,119|115,118] open[119,124|120,123] close[124,130|126,129] close[130,136|132,135] close[136,140|138,139] close[140,146|142,145] close[146,152|148,151] close[152,158|154,157] close[158,164|160,163] close[164,170|166,169] close[170,176|172,175] close[176,182|178,181] close[182,188|184,187] close[188,192|190,191] close[192,198|194,197] end=198
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,198] name="div" name[1,4] content[5,192] startTag[0,5] endTag[192,198]
        childNodes[0]: Element[5,19] name="a" name[6,7] content[8,15] startTag[5,8] endTag[15,19]
          childNodes: Element[8,15] name="b" name[9,10] content[11,11] startTag[8,11] endTag[11,15]
        childNodes[1]: Element[19,192] name="b" name[20,21] content[22,188] startTag[19,22] endTag[188,192]
          childNodes: Element[22,188] name="div" name[23,26] content[27,182] startTag[22,27] endTag[182,188]
            childNodes[0]: Element[27,34] name="a" name[28,29] content[30,30] startTag[27,30] endTag[30,34]
            childNodes[1]: Element[34,182] name="div" name[35,38] content[39,176] startTag[34,39] endTag[176,182]
              childNodes[0]: Element[39,46] name="a" name[40,41] content[42,42] startTag[39,42] endTag[42,46]
              childNodes[1]: Element[46,176] name="div" name[47,50] content[51,170] startTag[46,51] endTag[170,176]
                childNodes[0]: Element[51,58] name="a" name[52,53] content[54,54] startTag[51,54] endTag[54,58]
                childNodes[1]: Element[58,170] name="div" name[59,62] content[63,164] startTag[58,63] endTag[164,170]
                  childNodes[0]: Element[63,70] name="a" name[64,65] content[66,66] startTag[63,66] endTag[66,70]
                  childNodes[1]: Element[70,164] name="div" name[71,74] content[75,158] startTag[70,75] endTag[158,164]
                    childNodes[0]: Element[75,82] name="a" name[76,77] content[78,78] startTag[75,78] endTag[78,82]
                    childNodes[1]: Element[82,158] name="div" name[83,86] content[87,152] startTag[82,87] endTag[152,158]
                      childNodes[0]: Element[87,94] name="a" name[88,89] content[90,90] startTag[87,90] endTag[90,94]
                      childNodes[1]: Element[94,152] name="div" name[95,98] content[99,146] startTag[94,99] endTag[146,152]
                        childNodes[0]: Element[99,106] name="a" name[100,101] content[102,102] startTag[99,102] endTag[102,106]
                        childNodes[1]: Element[106,146] name="div" name[107,110] content[111,140] startTag[106,111] endTag[140,146]
                          childNodes: Element[111,140] name="a" name[112,113] content[114,136] startTag[111,114] endTag[136,140]
                            childNodes: Element[114,136] name="div" name[115,118] content[119,130] startTag[114,119] endTag[130,136]
                              childNodes: Element[119,130] name="div" name[120,123] content[124,124] startTag[119,124] endTag[124,130]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><a><b></b></a><b><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a></a><div><a><div><div></div></div></a></div></div></div></div></div></div></div></div></b></div>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,198] name="div" name[1,4] content[5,192] startTag[0,5] endTag[192,198]
        childNodes[0]: Element[5,19] name="a" name[6,7] content[8,15] startTag[5,8] endTag[15,19]
          childNodes: Element[8,15] name="b" name[9,10] content[11,11] startTag[8,11] endTag[11,15]
        childNodes[1]: Element[19,192] name="b" name[20,21] content[22,188] startTag[19,22] endTag[188,192]
          childNodes: Element[22,188] name="div" name[23,26] content[27,182] startTag[22,27] endTag[182,188]
            childNodes[0]: Element[27,34] name="a" name[28,29] content[30,30] startTag[27,30] endTag[30,34]
            childNodes[1]: Element[34,182] name="div" name[35,38] content[39,176] startTag[34,39] endTag[176,182]
              childNodes[0]: Element[39,46] name="a" name[40,41] content[42,42] startTag[39,42] endTag[42,46]
              childNodes[1]: Element[46,176] name="div" name[47,50] content[51,170] startTag[46,51] endTag[170,176]
                childNodes[0]: Element[51,58] name="a" name[52,53] content[54,54] startTag[51,54] endTag[54,58]
                childNodes[1]: Element[58,170] name="div" name[59,62] content[63,164] startTag[58,63] endTag[164,170]
                  childNodes[0]: Element[63,70] name="a" name[64,65] content[66,66] startTag[63,66] endTag[66,70]
                  childNodes[1]: Element[70,164] name="div" name[71,74] content[75,158] startTag[70,75] endTag[158,164]
                    childNodes[0]: Element[75,82] name="a" name[76,77] content[78,78] startTag[75,78] endTag[78,82]
                    childNodes[1]: Element[82,158] name="div" name[83,86] content[87,152] startTag[82,87] endTag[152,158]
                      childNodes[0]: Element[87,94] name="a" name[88,89] content[90,90] startTag[87,90] endTag[90,94]
                      childNodes[1]: Element[94,152] name="div" name[95,98] content[99,146] startTag[94,99] endTag[146,152]
                        childNodes[0]: Element[99,106] name="a" name[100,101] content[102,102] startTag[99,102] endTag[102,106]
                        childNodes[1]: Element[106,146] name="div" name[107,110] content[111,140] startTag[106,111] endTag[140,146]
                          childNodes: Element[111,140] name="a" name[112,113] content[114,136] startTag[111,114] endTag[136,140]
                            childNodes: Element[114,136] name="div" name[115,118] content[119,130] startTag[114,119] endTag[130,136]
                              childNodes: Element[119,130] name="div" name[120,123] content[124,124] startTag[119,124] endTag[124,130]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
