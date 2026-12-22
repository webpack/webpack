## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,15] exit:data[0,15] exit:chunk-text[0,15] exit:paragraph[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,34] enter:chunk-text[17,33] enter:data[17,33] exit:data[17,33] exit:chunk-text[17,33] exit:paragraph[17,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,53] enter:chunk-text[35,52] enter:data[35,52] exit:data[35,52] exit:chunk-text[35,52] exit:paragraph[35,53] enter:line-ending-blank[53,54] exit:line-ending-blank[53,54] enter:paragraph[54,73] enter:chunk-text[54,72] enter:data[54,72] exit:data[54,72] exit:chunk-text[54,72] exit:paragraph[54,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:paragraph[74,94] enter:chunk-text[74,93] enter:data[74,93] exit:data[74,93] exit:chunk-text[74,93] exit:paragraph[74,94] enter:line-ending-blank[94,95] exit:line-ending-blank[94,95] enter:paragraph[95,116] enter:chunk-text[95,115] enter:data[95,115] exit:data[95,115] exit:chunk-text[95,115] exit:paragraph[95,116] enter:line-ending-blank[116,117] exit:line-ending-blank[116,117] enter:paragraph[117,133] enter:chunk-text[117,132] enter:data[117,132] exit:data[117,132] exit:chunk-text[117,132] exit:paragraph[117,133] enter:line-ending-blank[133,134] exit:line-ending-blank[133,134] enter:paragraph[134,150] enter:chunk-text[134,149] enter:data[134,149] exit:data[134,149] exit:chunk-text[134,149] exit:paragraph[134,150] enter:line-ending-blank[150,151] exit:line-ending-blank[150,151] enter:paragraph[151,167] enter:chunk-text[151,166] enter:data[151,166] exit:data[151,166] exit:chunk-text[151,166] exit:paragraph[151,167] enter:line-ending-blank[167,168] exit:line-ending-blank[167,168] enter:paragraph[168,184] enter:chunk-text[168,183] enter:data[168,183] exit:data[168,183] exit:chunk-text[168,183] exit:paragraph[168,184] enter:line-ending-blank[184,185] exit:line-ending-blank[184,185] enter:paragraph[185,201] enter:chunk-text[185,200] enter:data[185,200] exit:data[185,200] exit:chunk-text[185,200] exit:paragraph[185,201] enter:line-ending-blank[201,202] exit:line-ending-blank[201,202] enter:paragraph[202,218] enter:chunk-text[202,217] enter:data[202,217] exit:data[202,217] exit:chunk-text[202,217] exit:paragraph[202,218] enter:line-ending-blank[218,219] exit:line-ending-blank[218,219] enter:atx-heading[219,236] enter:atx-heading-sequence[219,220] exit:atx-heading-sequence[219,220] enter:atx-heading-text[221,235] enter:chunk-text[221,235] enter:data[221,235] exit:data[221,235] exit:chunk-text[221,235] exit:atx-heading-text[221,235] exit:atx-heading[219,236] enter:line-ending-blank[236,237] exit:line-ending-blank[236,237] enter:atx-heading[237,252] enter:atx-heading-sequence[237,239] exit:atx-heading-sequence[237,239] enter:atx-heading-text[240,251] enter:chunk-text[240,251] enter:data[240,251] exit:data[240,251] exit:chunk-text[240,251] exit:atx-heading-text[240,251] exit:atx-heading[237,252] enter:line-ending-blank[252,253] exit:line-ending-blank[252,253] enter:atx-heading[253,255] enter:atx-heading-sequence[253,254] exit:atx-heading-sequence[253,254] exit:atx-heading[253,255] enter:line-ending-blank[255,256] exit:line-ending-blank[255,256] enter:atx-heading[256,258] enter:atx-heading-sequence[256,257] exit:atx-heading-sequence[256,257] exit:atx-heading[256,258] enter:paragraph[258,263] enter:chunk-text[258,262] enter:data[258,262] exit:data[258,262] exit:chunk-text[258,262] exit:paragraph[258,263] enter:line-ending-blank[263,264] exit:line-ending-blank[263,264] enter:atx-heading[264,265] enter:atx-heading-sequence[264,265] exit:atx-heading-sequence[264,265] exit:atx-heading[264,265] end=265
```

## parses: tree

```
Root[0,265]
  children[0]: Paragraph[0,16]
    children: Text[0,15] value="# not a heading"
  children[1]: Paragraph[17,34]
    children: Text[17,33] value="##\u000bnot a heading"
  children[2]: Paragraph[35,53]
    children: Text[35,52] value="###\fnot a heading"
  children[3]: Paragraph[54,73]
    children: Text[54,72] value="#### not a heading"
  children[4]: Paragraph[74,94]
    children: Text[74,93] value="##### not a heading"
  children[5]: Paragraph[95,116]
    children: Text[95,115] value="######　not a heading"
  children[6]: Paragraph[117,133]
    children: Text[117,132] value="#﻿not a heading"
  children[7]: Paragraph[134,150]
    children: Text[134,149] value="# not a heading"
  children[8]: Paragraph[151,167]
    children: Text[151,166] value="# not a heading"
  children[9]: Paragraph[168,184]
    children: Text[168,183] value="# not a heading"
  children[10]: Paragraph[185,201]
    children: Text[185,200] value="# not a heading"
  children[11]: Paragraph[202,218]
    children: Text[202,217] value="# not a heading"
  children[12]: Heading[219,236] value=1
    children: Text[221,235] value="normal heading"
  children[13]: Heading[237,252] value=2
    children: Text[240,251] value="tab heading"
  children[14]: Heading[253,255] value=1
  children[15]: Heading[256,258] value=1
  children[16]: Paragraph[258,263]
    children: Text[258,262] value="text"
  children[17]: Heading[264,265] value=1
```

## prints {"mode":"beautify"}: code

```
# not a heading

##\u000bnot a heading

###\fnot a heading

#### not a heading

##### not a heading

######　not a heading

#﻿not a heading

# not a heading

# not a heading

# not a heading

# not a heading

# not a heading

# normal heading

## tab heading

# 

# 

text

# 
```

## prints {"mode":"copy"}: code

```
# not a heading

##\u000bnot a heading

###\fnot a heading

#### not a heading

##### not a heading

######　not a heading

#﻿not a heading

# not a heading

# not a heading

# not a heading

# not a heading

# not a heading

# normal heading

##	tab heading

#

#
text

#
```
