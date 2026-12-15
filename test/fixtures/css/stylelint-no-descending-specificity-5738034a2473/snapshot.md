## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] at-keyword[20,26|21,26] whitespace[26,27] ident[27,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] hash[35,37|36,37]# whitespace[37,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,47] colon[47,48] whitespace[48,49] ident[49,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] whitespace[55,56] ident[56,57] whitespace[57,58] left-curly-bracket[58,59] whitespace[59,60] ident[60,65] colon[65,66] whitespace[66,67] ident[67,70] semicolon[70,71] whitespace[71,72] right-curly-bracket[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules[0]: QualifiedRule[0,19] block[4,19]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[6,16] name="color" name[6,11] value[13,16]
      value: Ident[13,16] value="red"
  rules[1]: AtRule[20,75] name="media" name[21,26] block[33,75]
    prelude[0]: Whitespace[26,27] value=" "
    prelude[1]: Ident[27,32] value="print"
    prelude[2]: Whitespace[32,33] value=" "
    rules[0]: QualifiedRule[35,55] block[40,55]
      prelude[0]: Hash[35,37] value="c" id name[36,37]
      prelude[1]: Whitespace[37,38] value=" "
      prelude[2]: Ident[38,39] value="a"
      prelude[3]: Whitespace[39,40] value=" "
      declarations: Declaration[42,52] name="color" name[42,47] value[49,52]
        value: Ident[49,52] value="red"
    rules[1]: QualifiedRule[56,73] block[58,73]
      prelude[0]: Ident[56,57] value="a"
      prelude[1]: Whitespace[57,58] value=" "
      declarations: Declaration[60,70] name="color" name[60,65] value[67,70]
        value: Ident[67,70] value="red"
```

## prints {"mode":"beautify"}: code

```
b a {
  color: red;
}
@media print {
  #c a {
    color: red;
  }
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
b a{color:red}@media print{#c a,a{color:red}}
```

## prints {"mode":"copy"}: code

```
b a { color: red; } @media print { #c a { color: red; } a { color: red; } }
```
