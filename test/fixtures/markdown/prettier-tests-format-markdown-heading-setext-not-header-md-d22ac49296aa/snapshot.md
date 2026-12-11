## tokenizes: tokens

```
enter:paragraph[0,114] enter:chunk-text[0,113] enter:character-escape[0,2] exit:character-escape[0,2] enter:data[2,13] exit:data[2,13] enter:character-escape[13,15] exit:character-escape[13,15] enter:data[15,26] exit:data[15,26] enter:character-escape[26,28] exit:character-escape[26,28] enter:data[28,37] exit:data[28,37] enter:character-escape[37,39] exit:character-escape[37,39] enter:data[39,46] exit:data[39,46] enter:character-escape[46,48] exit:character-escape[46,48] enter:data[48,49] exit:data[48,49] enter:character-escape[49,51] exit:character-escape[49,51] enter:data[51,55] exit:data[51,55] enter:character-escape[55,57] exit:character-escape[55,57] enter:data[57,65] exit:data[57,65] enter:character-escape[65,67] exit:character-escape[65,67] enter:data[67,72] exit:data[67,72] enter:character-escape[72,74] exit:character-escape[72,74] enter:data[74,79] exit:data[74,79] enter:character-escape[79,81] exit:character-escape[79,81] enter:data[81,87] exit:data[81,87] enter:character-escape[87,89] exit:character-escape[87,89] enter:data[89,99] exit:data[89,99] enter:strong[99,106] enter:attention-sequence[99,101] exit:attention-sequence[99,101] enter:chunk-text[101,104] enter:data[101,104] exit:data[101,104] exit:chunk-text[101,104] enter:attention-sequence[104,106] exit:attention-sequence[104,106] exit:strong[99,106] enter:data[106,113] exit:data[106,113] exit:chunk-text[0,113] exit:paragraph[0,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,124] enter:chunk-text[115,123] enter:character-escape[115,117] exit:character-escape[115,117] enter:data[117,123] exit:data[117,123] exit:chunk-text[115,123] exit:paragraph[115,124] end=124
```

## parses: tree

```
Root[0,124]
  children[0]: Paragraph[0,114]
    children[0]: Text[0,2] value="="
    children[1]: Text[2,13] value="==\n    ===\n"
    children[2]: Text[13,15] value="="
    children[3]: Text[15,26] value="==\n    ---\n"
    children[4]: Text[26,28] value="-"
    children[5]: Text[28,37] value="--\n    -\n"
    children[6]: Text[37,39] value="-"
    children[7]: Text[39,46] value="\n    =\n"
    children[8]: Text[46,48] value="="
    children[9]: Text[48,49] value="\n"
    children[10]: Text[49,51] value="\\"
    children[11]: Text[51,55] value="---\n"
    children[12]: Text[55,57] value="\\"
    children[13]: Text[57,65] value="===\n    "
    children[14]: Text[65,67] value="-"
    children[15]: Text[67,72] value="\n    "
    children[16]: Text[72,74] value="="
    children[17]: Text[74,79] value="\n    "
    children[18]: Text[79,81] value="\\"
    children[19]: Text[81,87] value="-\n    "
    children[20]: Text[87,89] value="\\"
    children[21]: Text[89,99] value="=\n-foo ---"
    children[22]: Strong[99,106]
      children: Text[101,104] value="bar"
    children[23]: Text[106,113] value="===あ==="
  children[1]: Paragraph[115,124]
    children[0]: Text[115,117] value="-"
    children[1]: Text[117,123] value="\n    -"
```

## prints {"mode":"beautify"}: code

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
