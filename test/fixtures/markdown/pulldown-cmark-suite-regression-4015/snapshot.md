## tokenizes: tokens

```
enter:setext-heading[0,4] enter:chunk-text[0,1] enter:data[0,1] exit:data[0,1] exit:chunk-text[0,1] enter:setext-heading-line[2,4] exit:setext-heading-line[2,4] exit:setext-heading[0,4] enter:paragraph[4,8] enter:chunk-text[4,7] enter:data[4,7] exit:data[4,7] exit:chunk-text[4,7] exit:paragraph[4,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,18] enter:chunk-text[9,17] enter:data[9,17] exit:data[9,17] exit:chunk-text[9,17] exit:paragraph[9,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,28] enter:chunk-text[19,27] enter:data[19,27] exit:data[19,27] exit:chunk-text[19,27] exit:paragraph[19,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,39] enter:chunk-text[29,38] enter:data[29,38] exit:data[29,38] exit:chunk-text[29,38] exit:paragraph[29,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,49] enter:chunk-text[40,48] enter:data[40,48] exit:data[40,48] exit:chunk-text[40,48] exit:paragraph[40,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,60] enter:chunk-text[50,59] enter:data[50,59] exit:data[50,59] exit:chunk-text[50,59] exit:paragraph[50,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:paragraph[61,71] enter:chunk-text[61,70] enter:data[61,70] exit:data[61,70] exit:chunk-text[61,70] exit:paragraph[61,71] enter:line-ending-blank[71,72] exit:line-ending-blank[71,72] enter:paragraph[72,83] enter:chunk-text[72,82] enter:data[72,82] exit:data[72,82] exit:chunk-text[72,82] exit:paragraph[72,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:paragraph[84,93] enter:chunk-text[84,92] enter:data[84,92] exit:data[84,92] exit:chunk-text[84,92] exit:paragraph[84,93] enter:line-ending-blank[93,94] exit:line-ending-blank[93,94] enter:paragraph[94,104] enter:chunk-text[94,103] enter:data[94,103] exit:data[94,103] exit:chunk-text[94,103] exit:paragraph[94,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,115] enter:chunk-text[105,114] enter:data[105,114] exit:data[105,114] exit:chunk-text[105,114] exit:paragraph[105,115] enter:line-ending-blank[115,116] exit:line-ending-blank[115,116] enter:paragraph[116,127] enter:chunk-text[116,126] enter:data[116,126] exit:data[116,126] exit:chunk-text[116,126] exit:paragraph[116,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:paragraph[128,138] enter:chunk-text[128,137] enter:data[128,137] exit:data[128,137] exit:chunk-text[128,137] exit:paragraph[128,138] enter:line-ending-blank[138,139] exit:line-ending-blank[138,139] enter:paragraph[139,150] enter:chunk-text[139,149] enter:data[139,149] exit:data[139,149] exit:chunk-text[139,149] exit:paragraph[139,150] enter:line-ending-blank[150,151] exit:line-ending-blank[150,151] enter:paragraph[151,162] enter:chunk-text[151,161] enter:data[151,161] exit:data[151,161] exit:chunk-text[151,161] exit:paragraph[151,162] enter:line-ending-blank[162,163] exit:line-ending-blank[162,163] enter:paragraph[163,175] enter:chunk-text[163,174] enter:data[163,174] exit:data[163,174] exit:chunk-text[163,174] exit:paragraph[163,175] end=175
```

## parses: tree

```
Root[0,175]
  children[0]: Heading[0,4] value=2 setext
    children: Text[0,1] value="a"
  children[1]: Paragraph[4,8]
    children[0]: Text[4,5] value="a"
    children[1]: Text[5,6] value="\n"
    children[2]: Text[6,7] value="a"
  children[2]: Paragraph[9,18]
    children[0]: Text[9,10] value="b"
    children[1]: Text[10,11] value="\n"
    children[2]: Text[11,13] value=":-"
    children[3]: Text[13,14] value="\n"
    children[4]: Text[14,15] value="b"
    children[5]: Text[15,16] value="\n"
    children[6]: Text[16,17] value="b"
  children[3]: Paragraph[19,28]
    children[0]: Text[19,20] value="c"
    children[1]: Text[20,21] value="\n"
    children[2]: Text[21,23] value="-:"
    children[3]: Text[23,24] value="\n"
    children[4]: Text[24,25] value="c"
    children[5]: Text[25,26] value="\n"
    children[6]: Text[26,27] value="c"
  children[4]: Paragraph[29,39]
    children[0]: Text[29,30] value="d"
    children[1]: Text[30,31] value="\n"
    children[2]: Text[31,34] value=":-:"
    children[3]: Text[34,35] value="\n"
    children[4]: Text[35,36] value="d"
    children[5]: Text[36,37] value="\n"
    children[6]: Text[37,38] value="d"
  children[5]: Paragraph[40,49]
    children[0]: Text[40,41] value="e"
    children[1]: Text[41,42] value="\n"
    children[2]: Text[42,44] value="|-"
    children[3]: Text[44,45] value="\n"
    children[4]: Text[45,46] value="e"
    children[5]: Text[46,47] value="\n"
    children[6]: Text[47,48] value="e"
  children[6]: Paragraph[50,60]
    children[0]: Text[50,51] value="f"
    children[1]: Text[51,52] value="\n"
    children[2]: Text[52,55] value="|:-"
    children[3]: Text[55,56] value="\n"
    children[4]: Text[56,57] value="f"
    children[5]: Text[57,58] value="\n"
    children[6]: Text[58,59] value="f"
  children[7]: Paragraph[61,71]
    children[0]: Text[61,62] value="f"
    children[1]: Text[62,63] value="\n"
    children[2]: Text[63,66] value="|-:"
    children[3]: Text[66,67] value="\n"
    children[4]: Text[67,68] value="f"
    children[5]: Text[68,69] value="\n"
    children[6]: Text[69,70] value="f"
  children[8]: Paragraph[72,83]
    children[0]: Text[72,73] value="g"
    children[1]: Text[73,74] value="\n"
    children[2]: Text[74,78] value="|:-:"
    children[3]: Text[78,79] value="\n"
    children[4]: Text[79,80] value="g"
    children[5]: Text[80,81] value="\n"
    children[6]: Text[81,82] value="g"
  children[9]: Paragraph[84,93]
    children[0]: Text[84,85] value="h"
    children[1]: Text[85,86] value="\n"
    children[2]: Text[86,88] value="-|"
    children[3]: Text[88,89] value="\n"
    children[4]: Text[89,90] value="h"
    children[5]: Text[90,91] value="\n"
    children[6]: Text[91,92] value="h"
  children[10]: Paragraph[94,104]
    children[0]: Text[94,95] value="i"
    children[1]: Text[95,96] value="\n"
    children[2]: Text[96,99] value=":-|"
    children[3]: Text[99,100] value="\n"
    children[4]: Text[100,101] value="i"
    children[5]: Text[101,102] value="\n"
    children[6]: Text[102,103] value="i"
  children[11]: Paragraph[105,115]
    children[0]: Text[105,106] value="j"
    children[1]: Text[106,107] value="\n"
    children[2]: Text[107,110] value="-:|"
    children[3]: Text[110,111] value="\n"
    children[4]: Text[111,112] value="j"
    children[5]: Text[112,113] value="\n"
    children[6]: Text[113,114] value="j"
  children[12]: Paragraph[116,127]
    children[0]: Text[116,117] value="k"
    children[1]: Text[117,118] value="\n"
    children[2]: Text[118,122] value=":-:|"
    children[3]: Text[122,123] value="\n"
    children[4]: Text[123,124] value="k"
    children[5]: Text[124,125] value="\n"
    children[6]: Text[125,126] value="k"
  children[13]: Paragraph[128,138]
    children[0]: Text[128,129] value="l"
    children[1]: Text[129,130] value="\n"
    children[2]: Text[130,133] value="|-|"
    children[3]: Text[133,134] value="\n"
    children[4]: Text[134,135] value="l"
    children[5]: Text[135,136] value="\n"
    children[6]: Text[136,137] value="l"
  children[14]: Paragraph[139,150]
    children[0]: Text[139,140] value="l"
    children[1]: Text[140,141] value="\n"
    children[2]: Text[141,145] value="|:-|"
    children[3]: Text[145,146] value="\n"
    children[4]: Text[146,147] value="l"
    children[5]: Text[147,148] value="\n"
    children[6]: Text[148,149] value="l"
  children[15]: Paragraph[151,162]
    children[0]: Text[151,152] value="m"
    children[1]: Text[152,153] value="\n"
    children[2]: Text[153,157] value="|-:|"
    children[3]: Text[157,158] value="\n"
    children[4]: Text[158,159] value="m"
    children[5]: Text[159,160] value="\n"
    children[6]: Text[160,161] value="m"
  children[16]: Paragraph[163,175]
    children[0]: Text[163,164] value="n"
    children[1]: Text[164,165] value="\n"
    children[2]: Text[165,170] value="|:-:|"
    children[3]: Text[170,171] value="\n"
    children[4]: Text[171,172] value="n"
    children[5]: Text[172,173] value="\n"
    children[6]: Text[173,174] value="n"
```

## prints {"mode":"beautify"}: code

```
a
---

a
a

b
:-
b
b

c
-:
c
c

d
:-:
d
d

e
|-
e
e

f
|:-
f
f

f
|-:
f
f

g
|:-:
g
g

h
-|
h
h

i
:-|
i
i

j
-:|
j
j

k
:-:|
k
k

l
|-|
l
l

l
|:-|
l
l

m
|-:|
m
m

n
|:-:|
n
n
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
a
---

a
a

| b |
| :--- |
| b |
| b |

| c |
| ---: |
| c |
| c |

| d |
| :---: |
| d |
| d |

| e |
| --- |
| e |
| e |

| f |
| :--- |
| f |
| f |

| f |
| ---: |
| f |
| f |

| g |
| :---: |
| g |
| g |

| h |
| --- |
| h |
| h |

| i |
| :--- |
| i |
| i |

| j |
| ---: |
| j |
| j |

| k |
| :---: |
| k |
| k |

| l |
| --- |
| l |
| l |

| l |
| :--- |
| l |
| l |

| m |
| ---: |
| m |
| m |

| n |
| :---: |
| n |
| n |
```

## prints {"mode":"copy"}: code

```
a
-
a
a

b
:-
b
b

c
-:
c
c

d
:-:
d
d

e
|-
e
e

f
|:-
f
f

f
|-:
f
f

g
|:-:
g
g

h
-|
h
h

i
:-|
i
i

j
-:|
j
j

k
:-:|
k
k

l
|-|
l
l

l
|:-|
l
l

m
|-:|
m
m

n
|:-:|
n
n

```
