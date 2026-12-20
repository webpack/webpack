## tokenizes: tokens

```
colon[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,13] colon[13,14] number[14,16]integer semicolon[16,17] right-curly-bracket[17,18] whitespace[18,19] delim[19,20] ident[20,24] left-curly-bracket[24,25] ident[25,31] colon[31,32] dimension[32,36|32,34|34,36]integer semicolon[36,37] ident[37,44] colon[44,45] function[45,50|45,49] dimension[50,53|50,51|51,53]integer whitespace[53,54] delim[54,55] whitespace[55,56] number[56,57]integer right-parenthesis[57,58] semicolon[58,59] ident[59,72] colon[72,73] dimension[73,76|73,74|74,76]integer semicolon[76,77] ident[77,82] colon[82,83] function[83,87|83,86] number[87,88]integer whitespace[88,89] number[89,91]integer whitespace[91,92] number[92,94]integer right-parenthesis[94,95] semicolon[95,96] right-curly-bracket[96,97] whitespace[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules[0]: QualifiedRule[0,18] block[5,18]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    declarations: Declaration[6,16] name="--v-259" name[6,13] value[14,16]
      value: Number[14,16] value=65 integer value[14,16]
  rules[1]: QualifiedRule[19,97] block[24,97]
    prelude[0]: Delim[19,20] value="."
    prelude[1]: Ident[20,24] value="x259"
    declarations[0]: Declaration[25,36] name="margin" name[25,31] value[32,36]
      value: Dimension[32,36] name="px" value=12 integer name[34,36] value[32,34]
    declarations[1]: Declaration[37,58] name="padding" name[37,44] value[45,58]
      value: Function[45,58] name="calc" name[45,49]
        value[0]: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
        value[1]: Whitespace[53,54] value=" "
        value[2]: Delim[54,55] value="*"
        value[3]: Whitespace[55,56] value=" "
        value[4]: Number[56,57] value=2 integer value[56,57]
    declarations[2]: Declaration[59,76] name="border-radius" name[59,72] value[73,76]
      value: Dimension[73,76] name="px" value=7 integer name[74,76] value[73,74]
    declarations[3]: Declaration[77,95] name="color" name[77,82] value[83,95]
      value: Function[83,95] name="rgb" name[83,86]
        value[0]: Number[87,88] value=4 integer value[87,88]
        value[1]: Whitespace[88,89] value=" "
        value[2]: Number[89,91] value=12 integer value[89,91]
        value[3]: Whitespace[91,92] value=" "
        value[4]: Number[92,94] value=28 integer value[92,94]
```

## prints {"mode":"beautify"}: code

```
:root {
  --v-259: 65;
}
.x259 {
  margin: 12px;
  padding: calc(1px * 2);
  border-radius: 7px;
  color: rgb(4 12 28);
}

```

## prints {"mode":"minify"}: code

```
:root{--v-259:65}.x259{color:#040c1c;border-radius:7px;margin:12px;padding:2px}
```

## prints {"mode":"copy"}: code

```
:root{--v-259:65;}
.x259{margin:12px;padding:calc(1px * 2);border-radius:7px;color:rgb(4 12 28);}

```
