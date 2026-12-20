## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] number[13,15]integer semicolon[15,16] right-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,22] left-curly-bracket[22,23] ident[23,29] colon[29,30] dimension[30,33|30,31|31,33]integer semicolon[33,34] ident[34,41] colon[41,42] function[42,47|42,46] dimension[47,50|47,48|48,50]integer whitespace[50,51] delim[51,52] whitespace[52,53] number[53,54]integer right-parenthesis[54,55] semicolon[55,56] ident[56,69] colon[69,70] dimension[70,73|70,71|71,73]integer semicolon[73,74] ident[74,79] colon[79,80] function[80,84|80,83] number[84,86]integer whitespace[86,87] number[87,90]integer whitespace[90,91] number[91,94]integer right-parenthesis[94,95] semicolon[95,96] right-curly-bracket[96,97] whitespace[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules[0]: QualifiedRule[0,17] block[5,17]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,15] name="--v-69" name[6,12] value[13,15]
      value: Number[13,15] value=69 integer value[13,15]
  rules[1]: QualifiedRule[18,97] block[22,97]
    prelude[0]: Delim[18,19] value="."
    prelude[1]: Ident[19,22] value="x69"
    declarations[0]: Declaration[23,33] name="margin" name[23,29] value[30,33]
      value: Dimension[30,33] name="px" value=4 integer name[31,33] value[30,31]
    declarations[1]: Declaration[34,55] name="padding" name[34,41] value[42,55]
      value: Function[42,55] name="calc" name[42,46]
        value[0]: Dimension[47,50] name="px" value=7 integer name[48,50] value[47,48]
        value[1]: Whitespace[50,51] value=" "
        value[2]: Delim[51,52] value="*"
        value[3]: Whitespace[52,53] value=" "
        value[4]: Number[53,54] value=2 integer value[53,54]
    declarations[2]: Declaration[56,73] name="border-radius" name[56,69] value[70,73]
      value: Dimension[70,73] name="px" value=6 integer name[71,73] value[70,71]
    declarations[3]: Declaration[74,95] name="color" name[74,79] value[80,95]
      value: Function[80,95] name="rgb" name[80,83]
        value[0]: Number[84,86] value=69 integer value[84,86]
        value[1]: Whitespace[86,87] value=" "
        value[2]: Number[87,90] value=207 integer value[87,90]
        value[3]: Whitespace[90,91] value=" "
        value[4]: Number[91,94] value=228 integer value[91,94]
```

## prints {"mode":"beautify"}: code

```
:root {
  --v-69: 69;
}
.x69 {
  margin: 4px;
  padding: calc(7px * 2);
  border-radius: 6px;
  color: rgb(69 207 228);
}

```

## prints {"mode":"minify"}: code

```
:root{--v-69:69}.x69{color:#45cfe4;border-radius:6px;margin:4px;padding:14px}
```

## prints {"mode":"copy"}: code

```
:root{--v-69:69;}
.x69{margin:4px;padding:calc(7px * 2);border-radius:6px;color:rgb(69 207 228);}

```
