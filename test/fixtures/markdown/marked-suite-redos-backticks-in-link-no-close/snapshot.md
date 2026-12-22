## tokenizes: tokens

```
enter:paragraph[0,216] enter:chunk-text[0,215] enter:data[0,1] exit:data[0,1] enter:code-text[1,14] enter:code-text-sequence[1,5] exit:code-text-sequence[1,5] enter:code-text-data[5,10] exit:code-text-data[5,10] enter:code-text-sequence[10,14] exit:code-text-sequence[10,14] exit:code-text[1,14] enter:data[14,15] exit:data[14,15] enter:code-text[15,28] enter:code-text-sequence[15,19] exit:code-text-sequence[15,19] enter:code-text-data[19,24] exit:code-text-data[19,24] enter:code-text-sequence[24,28] exit:code-text-sequence[24,28] exit:code-text[15,28] enter:data[28,29] exit:data[28,29] enter:code-text[29,42] enter:code-text-sequence[29,33] exit:code-text-sequence[29,33] enter:code-text-data[33,38] exit:code-text-data[33,38] enter:code-text-sequence[38,42] exit:code-text-sequence[38,42] exit:code-text[29,42] enter:data[42,43] exit:data[42,43] enter:code-text[43,56] enter:code-text-sequence[43,47] exit:code-text-sequence[43,47] enter:code-text-data[47,52] exit:code-text-data[47,52] enter:code-text-sequence[52,56] exit:code-text-sequence[52,56] exit:code-text[43,56] enter:data[56,57] exit:data[56,57] enter:code-text[57,70] enter:code-text-sequence[57,61] exit:code-text-sequence[57,61] enter:code-text-data[61,66] exit:code-text-data[61,66] enter:code-text-sequence[66,70] exit:code-text-sequence[66,70] exit:code-text[57,70] enter:data[70,71] exit:data[70,71] enter:code-text[71,84] enter:code-text-sequence[71,75] exit:code-text-sequence[71,75] enter:code-text-data[75,80] exit:code-text-data[75,80] enter:code-text-sequence[80,84] exit:code-text-sequence[80,84] exit:code-text[71,84] enter:data[84,85] exit:data[84,85] enter:code-text[85,98] enter:code-text-sequence[85,89] exit:code-text-sequence[85,89] enter:code-text-data[89,94] exit:code-text-data[89,94] enter:code-text-sequence[94,98] exit:code-text-sequence[94,98] exit:code-text[85,98] enter:data[98,99] exit:data[98,99] enter:code-text[99,112] enter:code-text-sequence[99,103] exit:code-text-sequence[99,103] enter:code-text-data[103,108] exit:code-text-data[103,108] enter:code-text-sequence[108,112] exit:code-text-sequence[108,112] exit:code-text[99,112] enter:data[112,113] exit:data[112,113] enter:code-text[113,126] enter:code-text-sequence[113,117] exit:code-text-sequence[113,117] enter:code-text-data[117,122] exit:code-text-data[117,122] enter:code-text-sequence[122,126] exit:code-text-sequence[122,126] exit:code-text[113,126] enter:data[126,127] exit:data[126,127] enter:code-text[127,140] enter:code-text-sequence[127,131] exit:code-text-sequence[127,131] enter:code-text-data[131,136] exit:code-text-data[131,136] enter:code-text-sequence[136,140] exit:code-text-sequence[136,140] exit:code-text[127,140] enter:data[140,141] exit:data[140,141] enter:code-text[141,155] enter:code-text-sequence[141,145] exit:code-text-sequence[141,145] enter:code-text-data[145,151] exit:code-text-data[145,151] enter:code-text-sequence[151,155] exit:code-text-sequence[151,155] exit:code-text[141,155] enter:data[155,156] exit:data[155,156] enter:code-text[156,170] enter:code-text-sequence[156,160] exit:code-text-sequence[156,160] enter:code-text-data[160,166] exit:code-text-data[160,166] enter:code-text-sequence[166,170] exit:code-text-sequence[166,170] exit:code-text[156,170] enter:data[170,171] exit:data[170,171] enter:code-text[171,185] enter:code-text-sequence[171,175] exit:code-text-sequence[171,175] enter:code-text-data[175,181] exit:code-text-data[175,181] enter:code-text-sequence[181,185] exit:code-text-sequence[181,185] exit:code-text[171,185] enter:data[185,186] exit:data[185,186] enter:code-text[186,200] enter:code-text-sequence[186,190] exit:code-text-sequence[186,190] enter:code-text-data[190,196] exit:code-text-data[190,196] enter:code-text-sequence[196,200] exit:code-text-sequence[196,200] exit:code-text[186,200] enter:data[200,201] exit:data[200,201] enter:code-text[201,215] enter:code-text-sequence[201,205] exit:code-text-sequence[201,205] enter:code-text-data[205,211] exit:code-text-data[205,211] enter:code-text-sequence[211,215] exit:code-text-sequence[211,215] exit:code-text[201,215] exit:chunk-text[0,215] exit:paragraph[0,216] end=216
```

## parses: tree

```
Root[0,216]
  children: Paragraph[0,216]
    children[0]: Text[0,1] value="["
    children[1]: InlineCode[1,14] value="code0"
    children[2]: Text[14,15] value=" "
    children[3]: InlineCode[15,28] value="code1"
    children[4]: Text[28,29] value=" "
    children[5]: InlineCode[29,42] value="code2"
    children[6]: Text[42,43] value=" "
    children[7]: InlineCode[43,56] value="code3"
    children[8]: Text[56,57] value=" "
    children[9]: InlineCode[57,70] value="code4"
    children[10]: Text[70,71] value=" "
    children[11]: InlineCode[71,84] value="code5"
    children[12]: Text[84,85] value=" "
    children[13]: InlineCode[85,98] value="code6"
    children[14]: Text[98,99] value=" "
    children[15]: InlineCode[99,112] value="code7"
    children[16]: Text[112,113] value=" "
    children[17]: InlineCode[113,126] value="code8"
    children[18]: Text[126,127] value=" "
    children[19]: InlineCode[127,140] value="code9"
    children[20]: Text[140,141] value=" "
    children[21]: InlineCode[141,155] value="code10"
    children[22]: Text[155,156] value=" "
    children[23]: InlineCode[156,170] value="code11"
    children[24]: Text[170,171] value=" "
    children[25]: InlineCode[171,185] value="code12"
    children[26]: Text[185,186] value=" "
    children[27]: InlineCode[186,200] value="code13"
    children[28]: Text[200,201] value=" "
    children[29]: InlineCode[201,215] value="code14"
```

## prints {"mode":"beautify"}: code

```
[`code0` `code1` `code2` `code3` `code4` `code5` `code6` `code7` `code8` `code9` `code10` `code11` `code12` `code13` `code14`
```

## prints {"mode":"copy"}: code

`````
[````code0```` ````code1```` ````code2```` ````code3```` ````code4```` ````code5```` ````code6```` ````code7```` ````code8```` ````code9```` ````code10```` ````code11```` ````code12```` ````code13```` ````code14````

`````
