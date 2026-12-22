## tokenizes: tokens

```
enter:paragraph[0,43] enter:chunk-text[0,42] enter:data[0,42] exit:data[0,42] exit:chunk-text[0,42] exit:paragraph[0,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,90] enter:chunk-text[44,89] enter:data[44,89] exit:data[44,89] exit:chunk-text[44,89] exit:paragraph[44,90] enter:line-ending-blank[90,91] exit:line-ending-blank[90,91] enter:paragraph[91,145] enter:chunk-text[91,144] enter:data[91,144] exit:data[91,144] exit:chunk-text[91,144] exit:paragraph[91,145] enter:line-ending-blank[145,146] exit:line-ending-blank[145,146] enter:paragraph[146,203] enter:chunk-text[146,202] enter:data[146,202] exit:data[146,202] exit:chunk-text[146,202] exit:paragraph[146,203] enter:line-ending-blank[203,204] exit:line-ending-blank[203,204] enter:paragraph[204,247] enter:chunk-text[204,246] enter:data[204,246] exit:data[204,246] exit:chunk-text[204,246] exit:paragraph[204,247] enter:line-ending-blank[247,248] exit:line-ending-blank[247,248] enter:paragraph[248,297] enter:chunk-text[248,296] enter:data[248,296] exit:data[248,296] exit:chunk-text[248,296] exit:paragraph[248,297] enter:line-ending-blank[297,298] exit:line-ending-blank[297,298] enter:paragraph[298,355] enter:chunk-text[298,354] enter:data[298,354] exit:data[298,354] exit:chunk-text[298,354] exit:paragraph[298,355] enter:line-ending-blank[355,356] exit:line-ending-blank[355,356] enter:paragraph[356,419] enter:chunk-text[356,418] enter:data[356,418] exit:data[356,418] exit:chunk-text[356,418] exit:paragraph[356,419] enter:line-ending-blank[419,420] exit:line-ending-blank[419,420] enter:paragraph[420,444] enter:chunk-text[420,443] enter:data[420,443] exit:data[420,443] exit:chunk-text[420,443] exit:paragraph[420,444] enter:line-ending-blank[444,445] exit:line-ending-blank[444,445] enter:paragraph[445,472] enter:chunk-text[445,471] enter:data[445,471] exit:data[445,471] exit:chunk-text[445,471] exit:paragraph[445,472] enter:line-ending-blank[472,473] exit:line-ending-blank[472,473] enter:paragraph[473,500] enter:chunk-text[473,499] enter:data[473,499] exit:data[473,499] exit:chunk-text[473,499] exit:paragraph[473,500] enter:line-ending-blank[500,501] exit:line-ending-blank[500,501] enter:paragraph[501,531] enter:chunk-text[501,530] enter:data[501,530] exit:data[501,530] exit:chunk-text[501,530] exit:paragraph[501,531] enter:line-ending-blank[531,532] exit:line-ending-blank[531,532] enter:paragraph[532,562] enter:chunk-text[532,561] enter:data[532,561] exit:data[532,561] exit:chunk-text[532,561] exit:paragraph[532,562] enter:line-ending-blank[562,563] exit:line-ending-blank[562,563] enter:paragraph[563,599] enter:chunk-text[563,598] enter:data[563,598] exit:data[563,598] exit:chunk-text[563,598] exit:paragraph[563,599] enter:line-ending-blank[599,600] exit:line-ending-blank[599,600] enter:paragraph[600,636] enter:chunk-text[600,635] enter:data[600,635] exit:data[600,635] exit:chunk-text[600,635] exit:paragraph[600,636] enter:line-ending-blank[636,637] exit:line-ending-blank[636,637] enter:paragraph[637,679] enter:chunk-text[637,678] enter:data[637,678] exit:data[637,678] exit:chunk-text[637,678] exit:paragraph[637,679] enter:line-ending-blank[679,680] exit:line-ending-blank[679,680] enter:paragraph[680,723] enter:chunk-text[680,722] enter:data[680,722] exit:data[680,722] exit:chunk-text[680,722] exit:paragraph[680,723] enter:line-ending-blank[723,724] exit:line-ending-blank[723,724] enter:paragraph[724,782] enter:chunk-text[724,781] enter:data[724,781] exit:data[724,781] exit:chunk-text[724,781] exit:paragraph[724,782] enter:line-ending-blank[782,783] exit:line-ending-blank[782,783] enter:paragraph[783,850] enter:chunk-text[783,849] enter:data[783,849] exit:data[783,849] exit:chunk-text[783,849] exit:paragraph[783,850] enter:line-ending-blank[850,851] exit:line-ending-blank[850,851] enter:paragraph[851,933] enter:chunk-text[851,932] enter:data[851,932] exit:data[851,932] exit:chunk-text[851,932] exit:paragraph[851,933] end=933
```

## parses: tree

```
Root[0,933]
  children[0]: Paragraph[0,43]
    children[0]: Text[0,16] value="Left | alignemnt"
    children[1]: Text[16,17] value="\n"
    children[2]: Text[17,33] value=":----|----------"
    children[3]: Text[33,34] value="\n"
    children[4]: Text[34,42] value="A    | A"
  children[1]: Paragraph[44,90]
    children[0]: Text[44,61] value="|Left | alignemnt"
    children[1]: Text[61,62] value="\n"
    children[2]: Text[62,79] value="|:----|----------"
    children[3]: Text[79,80] value="\n"
    children[4]: Text[80,89] value="|B    | B"
  children[2]: Paragraph[91,145]
    children[0]: Text[91,108] value="Left | alignemnt|"
    children[1]: Text[108,109] value="\n"
    children[2]: Text[109,126] value=":----|----------|"
    children[3]: Text[126,127] value="\n"
    children[4]: Text[127,144] value="C    | C        |"
  children[3]: Paragraph[146,203]
    children[0]: Text[146,164] value="|Left | alignemnt|"
    children[1]: Text[164,165] value="\n"
    children[2]: Text[165,183] value="|:----|----------|"
    children[3]: Text[183,184] value="\n"
    children[4]: Text[184,202] value="|D    | D        |"
  children[4]: Paragraph[204,247]
    children[0]: Text[204,220] value="Left | alignemnt"
    children[1]: Text[220,221] value="\n"
    children[2]: Text[221,237] value=":--- | ---------"
    children[3]: Text[237,238] value="\n"
    children[4]: Text[238,246] value="E    | E"
  children[5]: Paragraph[248,297]
    children[0]: Text[248,266] value="| Left | alignemnt"
    children[1]: Text[266,267] value="\n"
    children[2]: Text[267,285] value="| :--- | ---------"
    children[3]: Text[285,286] value="\n"
    children[4]: Text[286,296] value="| F    | F"
  children[6]: Paragraph[298,355]
    children[0]: Text[298,316] value="Left | alignemnt |"
    children[1]: Text[316,317] value="\n"
    children[2]: Text[317,335] value=":--- | --------- |"
    children[3]: Text[335,336] value="\n"
    children[4]: Text[336,354] value="G    | G         |"
  children[7]: Paragraph[356,419]
    children[0]: Text[356,376] value="| Left | alignemnt |"
    children[1]: Text[376,377] value="\n"
    children[2]: Text[377,397] value="| :--- | --------- |"
    children[3]: Text[397,398] value="\n"
    children[4]: Text[398,418] value="| H    | H         |"
  children[8]: Paragraph[420,444]
    children[0]: Text[420,434] value="Left|alignemnt"
    children[1]: Text[434,435] value="\n"
    children[2]: Text[435,439] value=":-|-"
    children[3]: Text[439,440] value="\n"
    children[4]: Text[440,443] value="I|I"
  children[9]: Paragraph[445,472]
    children[0]: Text[445,460] value="|Left|alignemnt"
    children[1]: Text[460,461] value="\n"
    children[2]: Text[461,466] value="|:-|-"
    children[3]: Text[466,467] value="\n"
    children[4]: Text[467,471] value="|J|J"
  children[10]: Paragraph[473,500]
    children[0]: Text[473,488] value="Left|alignemnt|"
    children[1]: Text[488,489] value="\n"
    children[2]: Text[489,494] value=":-|-|"
    children[3]: Text[494,495] value="\n"
    children[4]: Text[495,499] value="K|K|"
  children[11]: Paragraph[501,531]
    children[0]: Text[501,517] value="|Left|alignemnt|"
    children[1]: Text[517,518] value="\n"
    children[2]: Text[518,524] value="|:-|-|"
    children[3]: Text[524,525] value="\n"
    children[4]: Text[525,530] value="|L|L|"
  children[12]: Paragraph[532,562]
    children[0]: Text[532,548] value="Left | alignemnt"
    children[1]: Text[548,549] value="\n"
    children[2]: Text[549,555] value=":- | -"
    children[3]: Text[555,556] value="\n"
    children[4]: Text[556,561] value="M | M"
  children[13]: Paragraph[563,599]
    children[0]: Text[563,581] value="| Left | alignemnt"
    children[1]: Text[581,582] value="\n"
    children[2]: Text[582,590] value="| :- | -"
    children[3]: Text[590,591] value="\n"
    children[4]: Text[591,598] value="| N | N"
  children[14]: Paragraph[600,636]
    children[0]: Text[600,618] value="Left | alignemnt |"
    children[1]: Text[618,619] value="\n"
    children[2]: Text[619,627] value=":- | - |"
    children[3]: Text[627,628] value="\n"
    children[4]: Text[628,635] value="O | O |"
  children[15]: Paragraph[637,679]
    children[0]: Text[637,657] value="| Left | alignemnt |"
    children[1]: Text[657,658] value="\n"
    children[2]: Text[658,668] value="| :- | - |"
    children[3]: Text[668,669] value="\n"
    children[4]: Text[669,678] value="| P | P |"
  children[16]: Paragraph[680,723]
    children[0]: Text[680,701] value="Left    |   alignemnt"
    children[1]: Text[701,702] value="\n"
    children[2]: Text[702,710] value=":-   | -"
    children[3]: Text[710,711] value="\n"
    children[4]: Text[711,722] value="Q       | Q"
  children[17]: Paragraph[724,782]
    children[0]: Text[724,750] value="|    Left    |   alignemnt"
    children[1]: Text[750,751] value="\n"
    children[2]: Text[751,762] value="|  :-   | -"
    children[3]: Text[762,763] value="\n"
    children[4]: Text[763,781] value="|      R       | R"
  children[18]: Paragraph[783,850]
    children[0]: Text[783,810] value="Left    |   alignemnt     |"
    children[1]: Text[810,811] value="\n"
    children[2]: Text[811,826] value=":-   | -      |"
    children[3]: Text[826,827] value="\n"
    children[4]: Text[827,849] value="S       | S          |"
  children[19]: Paragraph[851,933]
    children[0]: Text[851,883] value="|    Left    |   alignemnt     |"
    children[1]: Text[883,884] value="\n"
    children[2]: Text[884,902] value="|  :-   | -      |"
    children[3]: Text[902,903] value="\n"
    children[4]: Text[903,932] value="|      T       | T          |"
```

## prints {"mode":"beautify"}: code

```
Left | alignemnt
:----|----------
A    | A

|Left | alignemnt
|:----|----------
|B    | B

Left | alignemnt|
:----|----------|
C    | C        |

|Left | alignemnt|
|:----|----------|
|D    | D        |

Left | alignemnt
:--- | ---------
E    | E

| Left | alignemnt
| :--- | ---------
| F    | F

Left | alignemnt |
:--- | --------- |
G    | G         |

| Left | alignemnt |
| :--- | --------- |
| H    | H         |

Left|alignemnt
:-|-
I|I

|Left|alignemnt
|:-|-
|J|J

Left|alignemnt|
:-|-|
K|K|

|Left|alignemnt|
|:-|-|
|L|L|

Left | alignemnt
:- | -
M | M

| Left | alignemnt
| :- | -
| N | N

Left | alignemnt |
:- | - |
O | O |

| Left | alignemnt |
| :- | - |
| P | P |

Left    |   alignemnt
:-   | -
Q       | Q

|    Left    |   alignemnt
|  :-   | -
|      R       | R

Left    |   alignemnt     |
:-   | -      |
S       | S          |

|    Left    |   alignemnt     |
|  :-   | -      |
|      T       | T          |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| Left | alignemnt |
| :--- | --- |
| A | A |

| Left | alignemnt |
| :--- | --- |
| B | B |

| Left | alignemnt |
| :--- | --- |
| C | C |

| Left | alignemnt |
| :--- | --- |
| D | D |

| Left | alignemnt |
| :--- | --- |
| E | E |

| Left | alignemnt |
| :--- | --- |
| F | F |

| Left | alignemnt |
| :--- | --- |
| G | G |

| Left | alignemnt |
| :--- | --- |
| H | H |

| Left | alignemnt |
| :--- | --- |
| I | I |

| Left | alignemnt |
| :--- | --- |
| J | J |

| Left | alignemnt |
| :--- | --- |
| K | K |

| Left | alignemnt |
| :--- | --- |
| L | L |

| Left | alignemnt |
| :--- | --- |
| M | M |

| Left | alignemnt |
| :--- | --- |
| N | N |

| Left | alignemnt |
| :--- | --- |
| O | O |

| Left | alignemnt |
| :--- | --- |
| P | P |

| Left | alignemnt |
| :--- | --- |
| Q | Q |

| Left | alignemnt |
| :--- | --- |
| R | R |

| Left | alignemnt |
| :--- | --- |
| S | S |

| Left | alignemnt |
| :--- | --- |
| T | T |
```

## prints {"mode":"copy"}: code

```
Left | alignemnt
:----|----------
A    | A

|Left | alignemnt
|:----|----------
|B    | B

Left | alignemnt|
:----|----------|
C    | C        |

|Left | alignemnt|
|:----|----------|
|D    | D        |

Left | alignemnt
:--- | ---------
E    | E

| Left | alignemnt
| :--- | ---------
| F    | F

Left | alignemnt |
:--- | --------- |
G    | G         |

| Left | alignemnt |
| :--- | --------- |
| H    | H         |

Left|alignemnt
:-|-
I|I

|Left|alignemnt
|:-|-
|J|J

Left|alignemnt|
:-|-|
K|K|

|Left|alignemnt|
|:-|-|
|L|L|

Left | alignemnt
:- | -
M | M

| Left | alignemnt
| :- | -
| N | N

Left | alignemnt |
:- | - |
O | O |

| Left | alignemnt |
| :- | - |
| P | P |

Left    |   alignemnt
:-   | -
Q       | Q

|    Left    |   alignemnt
|  :-   | -
|      R       | R

Left    |   alignemnt     |
:-   | -      |
S       | S          |

|    Left    |   alignemnt     |
|  :-   | -      |
|      T       | T          |

```
