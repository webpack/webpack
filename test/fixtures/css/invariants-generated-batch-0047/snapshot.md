## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] number[13,15]integer semicolon[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,22] left-curly-bracket[22,23] ident[23,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,41] colon[41,42] function[42,47|42,46] dimension[47,50|47,48|48,50]integer whitespace[50,51] delim[51,52] whitespace[52,53] number[53,54]integer right-parenthesis[54,55] semicolon[55,56] ident[56,69] colon[69,70] dimension[70,73|70,71|71,73]integer semicolon[73,74] ident[74,79] colon[79,80] function[80,84|80,83] number[84,86]integer whitespace[86,87] number[87,90]integer whitespace[90,91] number[91,93]integer right-parenthesis[93,94] semicolon[94,95] right-curly-bracket[95,96] whitespace[96,97] end=97
```

## parses: tree

```
Stylesheet[0,97]
  rules[0]: QualifiedRule[0,17] block[5,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,15] name="--v-47" name[6,12] value[13,15]
      value: Number[13,15] value=47 integer value[13,15]
  rules[1]: QualifiedRule[18,96] block[22,96]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,22] value="x47"
    declarations[0]: Declaration[23,33] name="margin" name[23,29] value[30,33]
      value: Dimension[30,33] name="px" value=8 integer name[31,33] value[30,31]
    declarations[1]: Declaration[34,55] name="padding" name[34,41] value[42,55]
      value: Function[42,55] name="calc" name[42,46]
        value[0]: Dimension[47,50] name="px" value=6 integer name[48,50] value[47,48]
        value[1]: Whitespace[50,51] value=" "
        value[2]: Delim[51,52] value="*"
        value[3]: Whitespace[52,53] value=" "
        value[4]: Number[53,54] value=2 integer value[53,54]
    declarations[2]: Declaration[56,73] name="border-radius" name[56,69] value[70,73]
      value: Dimension[70,73] name="px" value=2 integer name[71,73] value[70,71]
    declarations[3]: Declaration[74,94] name="color" name[74,79] value[80,94]
      value: Function[80,94] name="rgb" name[80,83]
        value[0]: Number[84,86] value=47 integer value[84,86]
        value[1]: Whitespace[86,87] value=" "
        value[2]: Number[87,90] value=141 integer value[87,90]
        value[3]: Whitespace[90,91] value=" "
        value[4]: Number[91,93] value=74 integer value[91,93]
```

## prints {"mode":"beautify"}: code

```
:root {
  --v-47: 47;
}
.x47 {
  margin: 8px;
  padding: calc(6px * 2);
  border-radius: 2px;
  color: rgb(47 141 74);
}

```

## prints {"mode":"minify"}: code

```
:root{--v-47:47}.x47{color:#2f8d4a;border-radius:2px;margin:8px;padding:12px}
```

## prints {"mode":"copy"}: code

```
:root{--v-47:47;}
.x47{margin:8px;padding:calc(6px * 2);border-radius:2px;color:rgb(47 141 74);}

```
