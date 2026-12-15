## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] number[12,13]integer semicolon[13,14] right-curly-bracket[14,15] whitespace[15,16] delim[16,17] ident[17,19] left-curly-bracket[19,20] ident[20,26] colon[26,27] dimension[27,30|27,28|28,30]integer semicolon[30,31] ident[31,38] colon[38,39] function[39,44|39,43] dimension[44,47|44,45|45,47]integer whitespace[47,48] delim[48,49] whitespace[49,50] number[50,51]integer right-parenthesis[51,52] semicolon[52,53] ident[53,66] colon[66,67] dimension[67,70|67,68|68,70]integer semicolon[70,71] ident[71,76] colon[76,77] function[77,81|77,80] number[81,82]integer whitespace[82,83] number[83,85]integer whitespace[85,86] number[86,88]integer right-parenthesis[88,89] semicolon[89,90] right-curly-bracket[90,91] whitespace[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules[0]: QualifiedRule[0,15] block[5,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,13] name="--v-5" name[6,11] value[12,13]
      value: Number[12,13] value=5 integer value[12,13]
  rules[1]: QualifiedRule[16,91] block[19,91]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,19] value="x5"
    declarations[0]: Declaration[20,30] name="margin" name[20,26] value[27,30]
      value: Dimension[27,30] name="px" value=5 integer name[28,30] value[27,28]
    declarations[1]: Declaration[31,52] name="padding" name[31,38] value[39,52]
      value: Function[39,52] name="calc" name[39,43]
        value[0]: Dimension[44,47] name="px" value=6 integer name[45,47] value[44,45]
        value[1]: Whitespace[47,48] value=" "
        value[2]: Delim[48,49] value="*"
        value[3]: Whitespace[49,50] value=" "
        value[4]: Number[50,51] value=2 integer value[50,51]
    declarations[2]: Declaration[53,70] name="border-radius" name[53,66] value[67,70]
      value: Dimension[67,70] name="px" value=5 integer name[68,70] value[67,68]
    declarations[3]: Declaration[71,89] name="color" name[71,76] value[77,89]
      value: Function[77,89] name="rgb" name[77,80]
        value[0]: Number[81,82] value=5 integer value[81,82]
        value[1]: Whitespace[82,83] value=" "
        value[2]: Number[83,85] value=15 integer value[83,85]
        value[3]: Whitespace[85,86] value=" "
        value[4]: Number[86,88] value=35 integer value[86,88]
```

## prints {"mode":"beautify"}: code

```
:root {
  --v-5: 5;
}
.x5 {
  margin: 5px;
  padding: calc(6px * 2);
  border-radius: 5px;
  color: rgb(5 15 35);
}

```

## prints {"mode":"minify"}: code

```
:root{--v-5:5}.x5{color:#050f23;border-radius:5px;margin:5px;padding:12px}
```

## prints {"mode":"copy"}: code

```
:root{--v-5:5;}
.x5{margin:5px;padding:calc(6px * 2);border-radius:5px;color:rgb(5 15 35);}

```
