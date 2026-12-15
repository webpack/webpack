## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,20] colon[20,21] number[21,22]integer right-parenthesis[22,23] semicolon[23,24] at-keyword[24,37|25,37] whitespace[37,38] ident[38,41] whitespace[41,42] dimension[42,45|42,43|43,45]integer semicolon[45,46] at-keyword[46,52|47,52] whitespace[52,53] left-parenthesis[53,54] left-parenthesis[54,55] ident[55,58] right-parenthesis[58,59] whitespace[59,60] ident[60,62] whitespace[62,63] left-parenthesis[63,64] ident[64,65] colon[65,66] number[66,67]integer right-parenthesis[67,68] right-parenthesis[68,69] whitespace[69,70] ident[70,73] whitespace[73,74] left-parenthesis[74,75] ident[75,78] right-parenthesis[78,79] left-curly-bracket[79,80] ident[80,81] left-curly-bracket[81,82] ident[82,87] colon[87,88] ident[88,91] right-curly-bracket[91,92] right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules[0]: AtRule[0,23] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--c"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,23] value="("
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Number[21,22] value=1 integer value[21,22]
  rules[1]: AtRule[24,45] name="custom-media" name[25,37]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: Ident[38,41] value="--o"
    prelude[2]: Whitespace[41,42] value=" "
    prelude[3]: Dimension[42,45] name="px" value=1 integer name[43,45] value[42,43]
  rules[2]: AtRule[46,93] name="media" name[47,52] block[79,93]
    prelude[0]: Whitespace[52,53] value=" "
    prelude[1]: SimpleBlock[53,69] value="("
      value[0]: SimpleBlock[54,59] value="("
        value: Ident[55,58] value="--c"
      value[1]: Whitespace[59,60] value=" "
      value[2]: Ident[60,62] value="or"
      value[3]: Whitespace[62,63] value=" "
      value[4]: SimpleBlock[63,68] value="("
        value[0]: Ident[64,65] value="x"
        value[1]: Colon[65,66] value=":"
        value[2]: Number[66,67] value=1 integer value[66,67]
    prelude[2]: Whitespace[69,70] value=" "
    prelude[3]: Ident[70,73] value="and"
    prelude[4]: Whitespace[73,74] value=" "
    prelude[5]: SimpleBlock[74,79] value="("
      value: Ident[75,78] value="--o"
    rules: QualifiedRule[80,92] block[81,92]
      prelude: Ident[80,81] value="a"
      declarations: Declaration[82,91] name="color" name[82,87] value[88,91]
        value: Ident[88,91] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-media --c (a:1);
@custom-media --o 1px;
@media ((--c) or (x:1)) and (--o) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --c (a:1);@custom-media --o 1px;@media ((--c) or (x:1)) and (--o){a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true}}: code

```
@media ((a:1) or (x:1)) and (--o){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@custom-media --c (a:1);@custom-media --o 1px;@media ((--c) or (x:1)) and (--o){a{color:red}}
```
