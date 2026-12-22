## tokenizes: tokens

```
enter:paragraph[0,50] enter:chunk-text[0,49] enter:data[0,49] exit:data[0,49] exit:chunk-text[0,49] exit:paragraph[0,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,114] enter:chunk-text[52,113] enter:data[52,113] exit:data[52,113] exit:chunk-text[52,113] exit:paragraph[52,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:paragraph[116,152] enter:chunk-text[116,151] enter:data[116,151] exit:data[116,151] exit:chunk-text[116,151] exit:paragraph[116,152] enter:line-ending-blank[152,153] exit:line-ending-blank[152,153] enter:line-ending-blank[153,154] exit:line-ending-blank[153,154] enter:paragraph[154,192] enter:chunk-text[154,191] enter:data[154,191] exit:data[154,191] exit:chunk-text[154,191] exit:paragraph[154,192] enter:line-ending-blank[192,193] exit:line-ending-blank[192,193] enter:line-ending-blank[193,194] exit:line-ending-blank[193,194] enter:paragraph[194,220] enter:chunk-text[194,219] enter:data[194,219] exit:data[194,219] exit:chunk-text[194,219] exit:paragraph[194,220] enter:line-ending-blank[220,221] exit:line-ending-blank[220,221] enter:paragraph[221,277] enter:chunk-text[221,276] enter:data[221,276] exit:data[221,276] exit:chunk-text[221,276] exit:paragraph[221,277] enter:line-ending-blank[277,278] exit:line-ending-blank[277,278] enter:line-ending-blank[278,279] exit:line-ending-blank[278,279] enter:paragraph[279,321] enter:chunk-text[279,320] enter:data[279,320] exit:data[279,320] exit:chunk-text[279,320] exit:paragraph[279,321] enter:line-ending-blank[321,322] exit:line-ending-blank[321,322] enter:paragraph[322,338] enter:chunk-text[322,337] enter:data[322,337] exit:data[322,337] exit:chunk-text[322,337] exit:paragraph[322,338] enter:line-ending-blank[338,339] exit:line-ending-blank[338,339] enter:paragraph[339,356] enter:chunk-text[339,355] enter:data[339,355] exit:data[339,355] exit:chunk-text[339,355] exit:paragraph[339,356] enter:line-ending-blank[356,357] exit:line-ending-blank[356,357] enter:setext-heading[357,371] enter:chunk-text[357,368] enter:data[357,368] exit:data[357,368] exit:chunk-text[357,368] enter:setext-heading-line[369,371] exit:setext-heading-line[369,371] exit:setext-heading[357,371] enter:paragraph[371,373] enter:chunk-text[371,372] enter:data[371,372] exit:data[371,372] exit:chunk-text[371,372] exit:paragraph[371,373] end=373
```

## parses: tree

```
Root[0,373]
  children[0]: Paragraph[0,50]
    children[0]: Text[0,7] value="table a"
    children[1]: Text[7,8] value="\n"
    children[2]: Text[8,21] value="|  a  |  b  |"
    children[3]: Text[21,22] value="\n"
    children[4]: Text[22,35] value="| --- | --- |"
    children[5]: Text[35,36] value="\n"
    children[6]: Text[36,49] value="|  c  |  d  |"
  children[1]: Paragraph[52,114]
    children[0]: Text[52,59] value="table b"
    children[1]: Text[59,60] value="\n"
    children[2]: Text[64,77] value="|  a  |  b  |"
    children[3]: Text[77,78] value="\n"
    children[4]: Text[82,95] value="| --- | --- |"
    children[5]: Text[95,96] value="\n"
    children[6]: Text[100,113] value="|  c  |  d  |"
  children[2]: Paragraph[116,152]
    children[0]: Text[116,123] value="table c"
    children[1]: Text[123,124] value="\n"
    children[2]: Text[125,132] value="a  |  b"
    children[3]: Text[132,133] value="\n"
    children[4]: Text[133,142] value="--- | ---"
    children[5]: Text[142,143] value="\n"
    children[6]: Text[144,151] value="c  |  d"
  children[3]: Paragraph[154,192]
    children[0]: Text[154,161] value="table d"
    children[1]: Text[161,162] value="\n"
    children[2]: Text[166,171] value="a | b"
    children[3]: Text[171,172] value="\n"
    children[4]: Text[176,181] value="--|--"
    children[5]: Text[181,182] value="\n"
    children[6]: Text[186,191] value="c | d"
  children[4]: Paragraph[194,220]
    children[0]: Text[194,201] value="table e"
    children[1]: Text[201,202] value="\n"
    children[2]: Text[202,207] value="a | b"
    children[3]: Text[207,208] value="\n"
    children[4]: Text[208,213] value="--|--"
    children[5]: Text[213,214] value="\n"
    children[6]: Text[214,219] value="c | d"
  children[5]: Paragraph[221,277]
    children[0]: Text[221,228] value="table f"
    children[1]: Text[228,229] value="\n"
    children[2]: Text[231,244] value="|  a  |  b  |"
    children[3]: Text[244,245] value="\n"
    children[4]: Text[247,260] value="| --- | --- |"
    children[5]: Text[260,261] value="\n"
    children[6]: Text[263,276] value="|  c  |  d  |"
  children[6]: Paragraph[279,321]
    children[0]: Text[279,286] value="table g"
    children[1]: Text[286,287] value="\n"
    children[2]: Text[290,297] value="a  |  b"
    children[3]: Text[297,298] value="\n"
    children[4]: Text[300,309] value="--- | ---"
    children[5]: Text[309,310] value="\n"
    children[6]: Text[313,320] value="c  |  d"
  children[7]: Paragraph[322,338]
    children[0]: Text[322,329] value="table h"
    children[1]: Text[329,330] value="\n"
    children[2]: Text[330,331] value="a"
    children[3]: Text[331,332] value="\n"
    children[4]: Text[332,335] value="|-|"
    children[5]: Text[335,336] value="\n"
    children[6]: Text[336,337] value="b"
  children[8]: Paragraph[339,356]
    children[0]: Text[339,346] value="table i"
    children[1]: Text[346,347] value="\n"
    children[2]: Text[347,350] value="| a"
    children[3]: Text[350,351] value="\n"
    children[4]: Text[351,353] value="|-"
    children[5]: Text[353,354] value="\n"
    children[6]: Text[354,355] value="b"
  children[9]: Heading[357,371] value=2 setext
    children[0]: Text[357,364] value="table j"
    children[1]: Text[364,365] value="\n"
    children[2]: Text[365,368] value="| a"
  children[10]: Paragraph[371,373]
    children: Text[371,372] value="b"
```

## prints {"mode":"beautify"}: code

```
table a
|  a  |  b  |
| --- | --- |
|  c  |  d  |

table b
|  a  |  b  |
| --- | --- |
|  c  |  d  |

table c
a  |  b
--- | ---
c  |  d

table d
a | b
--|--
c | d

table e
a | b
--|--
c | d

table f
|  a  |  b  |
| --- | --- |
|  c  |  d  |

table g
a  |  b
--- | ---
c  |  d

table h
a
|-|
b

table i
| a
|-
b

table j
| a
---

b
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
table a

| a | b |
| --- | --- |
| c | d |

table b
|  a  |  b  |
    | --- | --- |
|  c  |  d  |

table c

| a | b |
| --- | --- |
| c | d |

table d
a | b
    --|--
c | d

table e

| a | b |
| --- | --- |
| c | d |

table f

| a | b |
| --- | --- |
| c | d |

table g

| a | b |
| --- | --- |
| c | d |

table h

| a |
| --- |
| b |

table i

| a |
| --- |
| b |

table j
| a
---

b
```

## prints {"mode":"copy"}: code

```
table a
|  a  |  b  |
| --- | --- |
|  c  |  d  |


table b
    |  a  |  b  |
    | --- | --- |
    |  c  |  d  |


table c
 a  |  b
--- | ---
 c  |  d


table d
    a | b
    --|--
    c | d


table e
a | b
--|--
c | d

table f
  |  a  |  b  |
  | --- | --- |
  |  c  |  d  |


table g
   a  |  b
  --- | ---
   c  |  d

table h
a
|-|
b

table i
| a
|-
b

table j
| a
-
b

```
