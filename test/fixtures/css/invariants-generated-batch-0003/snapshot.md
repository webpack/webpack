## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] number[12,13]integer semicolon[13,14] right-curly-bracket[14,15] whitespace[15,16] delim[16,17] ident[17,19] left-curly-bracket[19,20] ident[20,26] colon[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] ident[31,38] colon[38,39] function[39,44|39,43] dimension[44,47|44,45|45,47]integer whitespace[47,48] delim[48,49] whitespace[49,50] number[50,51]integer right-parenthesis[51,52] semicolon[52,53] ident[53,66] colon[66,67] dimension[67,70|67,68|68,70]integer semicolon[70,71] ident[71,76] colon[76,77] function[77,81|77,80] number[81,82]integer whitespace[82,83] number[83,84]integer whitespace[84,85] number[85,87]integer right-parenthesis[87,88] semicolon[88,89] right-curly-bracket[89,90] whitespace[90,91] end=91
```

## parses: tree

```
Stylesheet[0,91]
  rules[0]: QualifiedRule[0,15] block[5,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,13] name="--v-3" name[6,11] value[12,13]
      value: Number[12,13] value=3 integer value[12,13]
  rules[1]: QualifiedRule[16,90] block[19,90]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,19] value="x3"
    declarations[0]: Declaration[20,30] name="margin" name[20,26] value[27,30]
      value: Dimension[27,30] name="px" value=3 integer name[28,30] value[27,28]
    declarations[1]: Declaration[31,52] name="padding" name[31,38] value[39,52]
      value: Function[39,52] name="calc" name[39,43]
        value[0]: Dimension[44,47] name="px" value=4 integer name[45,47] value[44,45]
        value[1]: Whitespace[47,48] value=" "
        value[2]: Delim[48,49] value="*"
        value[3]: Whitespace[49,50] value=" "
        value[4]: Number[50,51] value=2 integer value[50,51]
    declarations[2]: Declaration[53,70] name="border-radius" name[53,66] value[67,70]
      value: Dimension[67,70] name="px" value=3 integer name[68,70] value[67,68]
    declarations[3]: Declaration[71,88] name="color" name[71,76] value[77,88]
      value: Function[77,88] name="rgb" name[77,80]
        value[0]: Number[81,82] value=3 integer value[81,82]
        value[1]: Whitespace[82,83] value=" "
        value[2]: Number[83,84] value=9 integer value[83,84]
        value[3]: Whitespace[84,85] value=" "
        value[4]: Number[85,87] value=21 integer value[85,87]
```

## prints {"mode":"beautify"}: code

```
:root {
  --v-3: 3;
}
.x3 {
  margin: 3px;
  padding: calc(4px * 2);
  border-radius: 3px;
  color: rgb(3 9 21);
}

```

## prints {"mode":"minify"}: code

```
:root{--v-3:3}.x3{color:#030915;border-radius:3px;margin:3px;padding:8px}
```

## prints {"mode":"copy"}: code

```
:root{--v-3:3;}
.x3{margin:3px;padding:calc(4px * 2);border-radius:3px;color:rgb(3 9 21);}

```
