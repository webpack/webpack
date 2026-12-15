## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,13] colon[13,14] number[14,16]integer semicolon[16,17] right-curly-bracket[17,18] whitespace[18,19] delim[19,20] ident[20,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] dimension[32,35|32,33|33,35]integer semicolon[35,36] ident[36,43] colon[43,44] function[44,49|44,48] dimension[49,52|49,50|50,52]integer whitespace[52,53] delim[53,54] whitespace[54,55] number[55,56]integer right-parenthesis[56,57] semicolon[57,58] ident[58,71] colon[71,72] dimension[72,75|72,73|73,75]integer semicolon[75,76] ident[76,81] colon[81,82] function[82,86|82,85] number[86,89]integer whitespace[89,90] number[90,93]integer whitespace[93,94] number[94,97]integer right-parenthesis[97,98] semicolon[98,99] right-curly-bracket[99,100] whitespace[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules[0]: QualifiedRule[0,18] block[5,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,16] name="--v-417" name[6,13] value[14,16]
      value: Number[14,16] value=29 integer value[14,16]
  rules[1]: QualifiedRule[19,100] block[24,100]
    prelude[0]: Delim[19,20] value="."
    prelude[1]: Ident[20,24] value="x417"
    declarations[0]: Declaration[25,35] name="margin" name[25,31] value[32,35]
      value: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
    declarations[1]: Declaration[36,57] name="padding" name[36,43] value[44,57]
      value: Function[44,57] name="calc" name[44,48]
        value[0]: Dimension[49,52] name="px" value=5 integer name[50,52] value[49,50]
        value[1]: Whitespace[52,53] value=" "
        value[2]: Delim[53,54] value="*"
        value[3]: Whitespace[54,55] value=" "
        value[4]: Number[55,56] value=2 integer value[55,56]
    declarations[2]: Declaration[58,75] name="border-radius" name[58,71] value[72,75]
      value: Dimension[72,75] name="px" value=3 integer name[73,75] value[72,73]
    declarations[3]: Declaration[76,98] name="color" name[76,81] value[82,98]
      value: Function[82,98] name="rgb" name[82,85]
        value[0]: Number[86,89] value=162 integer value[86,89]
        value[1]: Whitespace[89,90] value=" "
        value[2]: Number[90,93] value=231 integer value[90,93]
        value[3]: Whitespace[93,94] value=" "
        value[4]: Number[94,97] value=114 integer value[94,97]
```

## prints {"mode":"beautify"}: code

```
:root {
  --v-417: 29;
}
.x417 {
  margin: 1px;
  padding: calc(5px * 2);
  border-radius: 3px;
  color: rgb(162 231 114);
}

```

## prints {"mode":"minify"}: code

```
:root{--v-417:29}.x417{color:#a2e772;border-radius:3px;margin:1px;padding:10px}
```

## prints {"mode":"copy"}: code

```
:root{--v-417:29;}
.x417{margin:1px;padding:calc(5px * 2);border-radius:3px;color:rgb(162 231 114);}

```
