## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,22] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] exit:paragraph[18,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,40] enter:chunk-text[23,39] enter:data[23,39] exit:data[23,39] exit:chunk-text[23,39] exit:paragraph[23,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,46] enter:chunk-text[41,45] enter:data[41,45] exit:data[41,45] exit:chunk-text[41,45] exit:paragraph[41,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,64] enter:chunk-text[47,63] enter:data[47,63] exit:data[47,63] exit:chunk-text[47,63] exit:paragraph[47,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:paragraph[65,70] enter:chunk-text[65,69] enter:data[65,69] exit:data[65,69] exit:chunk-text[65,69] exit:paragraph[65,70] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:paragraph[71,77] enter:chunk-text[71,76] enter:data[71,76] exit:data[71,76] exit:chunk-text[71,76] exit:paragraph[71,77] enter:line-ending-blank[77,78] exit:line-ending-blank[77,78] enter:paragraph[78,84] enter:chunk-text[78,83] enter:data[78,83] exit:data[78,83] exit:chunk-text[78,83] exit:paragraph[78,84] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:paragraph[85,134] enter:chunk-text[85,133] enter:data[85,133] exit:data[85,133] exit:chunk-text[85,133] exit:paragraph[85,134] enter:line-ending-blank[134,135] exit:line-ending-blank[134,135] enter:paragraph[135,184] enter:chunk-text[135,183] enter:data[135,183] exit:data[135,183] exit:chunk-text[135,183] exit:paragraph[135,184] enter:line-ending-blank[184,185] exit:line-ending-blank[184,185] enter:paragraph[185,223] enter:chunk-text[185,222] enter:data[185,222] exit:data[185,222] exit:chunk-text[185,222] exit:paragraph[185,223] end=223
```

## parses: tree

```
Root[0,223]
  children[0]: Paragraph[0,17]
    children: Text[0,16] value="Not enough table"
  children[1]: Paragraph[18,22]
    children[0]: Text[18,19] value="|"
    children[1]: Text[19,20] value="\n"
    children[2]: Text[20,21] value="|"
  children[2]: Paragraph[23,40]
    children: Text[23,39] value="Not enough table"
  children[3]: Paragraph[41,46]
    children[0]: Text[41,43] value="|x"
    children[1]: Text[43,44] value="\n"
    children[2]: Text[44,45] value="|"
  children[4]: Paragraph[47,64]
    children: Text[47,63] value="Not enough table"
  children[5]: Paragraph[65,70]
    children[0]: Text[65,66] value="|"
    children[1]: Text[66,67] value="\n"
    children[2]: Text[67,69] value="|-"
  children[6]: Paragraph[71,77]
    children: Text[71,76] value="Table"
  children[7]: Paragraph[78,84]
    children[0]: Text[78,80] value="|x"
    children[1]: Text[80,81] value="\n"
    children[2]: Text[81,83] value="|-"
  children[8]: Paragraph[85,134]
    children[0]: Text[85,101] value="Not enough table"
    children[1]: Text[101,102] value="\n"
    children[2]: Text[102,117] value="| col1 | col2 |"
    children[3]: Text[117,118] value="\n"
    children[4]: Text[118,133] value="|      | ---- |"
  children[9]: Paragraph[135,184]
    children[0]: Text[135,151] value="Not enough table"
    children[1]: Text[151,152] value="\n"
    children[2]: Text[152,167] value="| col1 | col2 |"
    children[3]: Text[167,168] value="\n"
    children[4]: Text[168,183] value="| :    | ---- |"
  children[10]: Paragraph[185,223]
    children[0]: Text[185,190] value="Table"
    children[1]: Text[190,191] value="\n"
    children[2]: Text[191,206] value="| col1 | col2 |"
    children[3]: Text[206,207] value="\n"
    children[4]: Text[207,222] value="| ---- | ---- |"
```

## prints {"mode":"beautify"}: code

```
Not enough table

|
|

Not enough table

|x
|

Not enough table

|
|-

Table

|x
|-

Not enough table
| col1 | col2 |
|      | ---- |

Not enough table
| col1 | col2 |
| :    | ---- |

Table
| col1 | col2 |
| ---- | ---- |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
Not enough table

|
|

Not enough table

|x
|

Not enough table

|
    |-

Table

| x |
| --- |

Not enough table
| col1 | col2 |
|      | ---- |

Not enough table
| col1 | col2 |
| :    | ---- |

Table

| col1 | col2 |
| --- | --- |
```

## prints {"mode":"copy"}: code

```
Not enough table

|
|

Not enough table

|x
|

Not enough table

|
|-

Table

|x
|-

Not enough table
| col1 | col2 |
|      | ---- |

Not enough table
| col1 | col2 |
| :    | ---- |

Table
| col1 | col2 |
| ---- | ---- |

```
