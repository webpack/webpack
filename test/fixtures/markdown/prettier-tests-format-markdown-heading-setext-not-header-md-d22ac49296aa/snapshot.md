## tokenizes: tokens

```
enter:paragraph[0,114] enter:chunk-text[0,113] enter:character-escape[0,2] exit:character-escape[0,2] enter:data[2,13] exit:data[2,13] enter:character-escape[13,15] exit:character-escape[13,15] enter:data[15,26] exit:data[15,26] enter:character-escape[26,28] exit:character-escape[26,28] enter:data[28,37] exit:data[28,37] enter:character-escape[37,39] exit:character-escape[37,39] enter:data[39,46] exit:data[39,46] enter:character-escape[46,48] exit:character-escape[46,48] enter:data[48,49] exit:data[48,49] enter:character-escape[49,51] exit:character-escape[49,51] enter:data[51,55] exit:data[51,55] enter:character-escape[55,57] exit:character-escape[55,57] enter:data[57,65] exit:data[57,65] enter:character-escape[65,67] exit:character-escape[65,67] enter:data[67,72] exit:data[67,72] enter:character-escape[72,74] exit:character-escape[72,74] enter:data[74,79] exit:data[74,79] enter:character-escape[79,81] exit:character-escape[79,81] enter:data[81,87] exit:data[81,87] enter:character-escape[87,89] exit:character-escape[87,89] enter:data[89,99] exit:data[89,99] enter:strong[99,106] enter:attention-sequence[99,101] exit:attention-sequence[99,101] enter:chunk-text[101,104] enter:data[101,104] exit:data[101,104] exit:chunk-text[101,104] enter:attention-sequence[104,106] exit:attention-sequence[104,106] exit:strong[99,106] enter:data[106,113] exit:data[106,113] exit:chunk-text[0,113] exit:paragraph[0,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,124] enter:chunk-text[115,123] enter:character-escape[115,117] exit:character-escape[115,117] enter:data[117,123] exit:data[117,123] exit:chunk-text[115,123] exit:paragraph[115,124] end=124
```

## parses: tree

```
Root[0,124]
  children[0]: Paragraph[0,114]
    children[0]: Text[0,2] value="="
    children[1]: Text[2,4] value="=="
    children[2]: Text[4,5] value="\n"
    children[3]: Text[9,12] value="==="
    children[4]: Text[12,13] value="\n"
    children[5]: Text[13,15] value="="
    children[6]: Text[15,17] value="=="
    children[7]: Text[17,18] value="\n"
    children[8]: Text[22,25] value="---"
    children[9]: Text[25,26] value="\n"
    children[10]: Text[26,28] value="-"
    children[11]: Text[28,30] value="--"
    children[12]: Text[30,31] value="\n"
    children[13]: Text[35,36] value="-"
    children[14]: Text[36,37] value="\n"
    children[15]: Text[37,39] value="-"
    children[16]: Text[39,40] value="\n"
    children[17]: Text[44,45] value="="
    children[18]: Text[45,46] value="\n"
    children[19]: Text[46,48] value="="
    children[20]: Text[48,49] value="\n"
    children[21]: Text[49,51] value="\\"
    children[22]: Text[51,54] value="---"
    children[23]: Text[54,55] value="\n"
    children[24]: Text[55,57] value="\\"
    children[25]: Text[57,60] value="==="
    children[26]: Text[60,61] value="\n"
    children[27]: Text[65,67] value="-"
    children[28]: Text[67,68] value="\n"
    children[29]: Text[72,74] value="="
    children[30]: Text[74,75] value="\n"
    children[31]: Text[79,81] value="\\"
    children[32]: Text[81,82] value="-"
    children[33]: Text[82,83] value="\n"
    children[34]: Text[87,89] value="\\"
    children[35]: Text[89,90] value="="
    children[36]: Text[90,91] value="\n"
    children[37]: Text[91,99] value="-foo ---"
    children[38]: Strong[99,106]
      children: Text[101,104] value="bar"
    children[39]: Text[106,113] value="===あ==="
  children[1]: Paragraph[115,124]
    children[0]: Text[115,117] value="-"
    children[1]: Text[117,118] value="\n"
    children[2]: Text[122,123] value="-"
```

## prints {"mode":"beautify"}: code

```
\=\=\=
\=\=\=
\=\=\=
\-\-\-
\-\-\-
\-
\-
\=
\=
\\\-\-\-
\\\=\=\=
\-
\=
\\\-
\\\=
-foo ---**bar**===あ===

\-
\-
```

## prints {"mode":"copy"}: code

```
\===
    ===
\===
    ---
\---
    -
\-
    =
\=
\\---
\\===
    \-
    \=
    \\-
    \\=
-foo ---**bar**===あ===

\-
    -

```
