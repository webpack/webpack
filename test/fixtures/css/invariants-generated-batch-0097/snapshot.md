## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,12] colon[12,13] number[13,14]integer semicolon[14,15] right-curly-bracket[15,16] whitespace[16,17] delim[17,18] ident[18,21] left-curly-bracket[21,22] ident[22,28] colon[28,29] dimension[29,32|29,30|30,32]integer semicolon[32,33] ident[33,40] colon[40,41] function[41,46|41,45] dimension[46,49|46,47|47,49]integer whitespace[49,50] delim[50,51] whitespace[51,52] number[52,53]integer right-parenthesis[53,54] semicolon[54,55] ident[55,68] colon[68,69] dimension[69,72|69,70|70,72]integer semicolon[72,73] ident[73,78] colon[78,79] function[79,83|79,82] number[83,85]integer whitespace[85,86] number[86,88]integer whitespace[88,89] number[89,92]integer right-parenthesis[92,93] semicolon[93,94] right-curly-bracket[94,95] whitespace[95,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
  rules[0]: QualifiedRule[0,16] block[5,16]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,14] name="--v-97" name[6,12] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
  rules[1]: QualifiedRule[17,95] block[21,95]
    prelude[0]: Delim[17,18] value="."
    prelude[1]: Ident[18,21] value="x97"
    declarations[0]: Declaration[22,32] name="margin" name[22,28] value[29,32]
      value: Dimension[29,32] name="px" value=6 integer name[30,32] value[29,30]
    declarations[1]: Declaration[33,54] name="padding" name[33,40] value[41,54]
      value: Function[41,54] name="calc" name[41,45]
        value[0]: Dimension[46,49] name="px" value=7 integer name[47,49] value[46,47]
        value[1]: Whitespace[49,50] value=" "
        value[2]: Delim[50,51] value="*"
        value[3]: Whitespace[51,52] value=" "
        value[4]: Number[52,53] value=2 integer value[52,53]
    declarations[2]: Declaration[55,72] name="border-radius" name[55,68] value[69,72]
      value: Dimension[69,72] name="px" value=7 integer name[70,72] value[69,70]
    declarations[3]: Declaration[73,93] name="color" name[73,78] value[79,93]
      value: Function[79,93] name="rgb" name[79,82]
        value[0]: Number[83,85] value=97 integer value[83,85]
        value[1]: Whitespace[85,86] value=" "
        value[2]: Number[86,88] value=36 integer value[86,88]
        value[3]: Whitespace[88,89] value=" "
        value[4]: Number[89,92] value=169 integer value[89,92]
```

## prints {"mode":"beautify"}: code

```
:root {
  --v-97: 0;
}
.x97 {
  margin: 6px;
  padding: calc(7px * 2);
  border-radius: 7px;
  color: rgb(97 36 169);
}

```

## prints {"mode":"minify"}: code

```
:root{--v-97:0}.x97{color:#6124a9;border-radius:7px;margin:6px;padding:14px}
```

## prints {"mode":"copy"}: code

```
:root{--v-97:0;}
.x97{margin:6px;padding:calc(7px * 2);border-radius:7px;color:rgb(97 36 169);}

```
