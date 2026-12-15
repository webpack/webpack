## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] right-curly-bracket[36,37] delim[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,46] colon[46,47] number[47,48]integer right-curly-bracket[48,49] at-keyword[49,55|50,55] whitespace[55,56] left-parenthesis[56,57] ident[57,66] colon[66,67] dimension[67,70|67,68|68,70]integer right-parenthesis[70,71] left-curly-bracket[71,72] delim[72,73] ident[73,74] left-curly-bracket[74,75] ident[75,80] colon[80,81] ident[81,85] right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules[0]: AtRule[0,37] name="media" name[1,6] block[22,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
    rules: QualifiedRule[23,36] block[25,36]
      prelude[0]: Delim[23,24] value="."
      prelude[1]: Ident[24,25] value="a"
      declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
        value: Ident[32,35] value="red"
  rules[1]: QualifiedRule[37,49] block[39,49]
    prelude[0]: Delim[37,38] value="."
    prelude[1]: Ident[38,39] value="b"
    declarations: Declaration[40,48] name="margin" name[40,46] value[47,48]
      value: Number[47,48] value=0 integer value[47,48]
  rules[2]: AtRule[49,87] name="media" name[50,55] block[71,87]
    prelude[0]: Whitespace[55,56] value=" "
    prelude[1]: SimpleBlock[56,71] value="("
      value[0]: Ident[57,66] value="min-width"
      value[1]: Colon[66,67] value=":"
      value[2]: Dimension[67,70] name="px" value=1 integer name[68,70] value[67,68]
    rules: QualifiedRule[72,86] block[74,86]
      prelude[0]: Delim[72,73] value="."
      prelude[1]: Ident[73,74] value="c"
      declarations: Declaration[75,85] name="color" name[75,80] value[81,85]
        value: Ident[81,85] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1px) {
  .a {
    color: red;
  }
}
.b {
  margin: 0;
}
@media (min-width: 1px) {
  .c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px){.a{color:red}}.b{margin:0}@media (width>=1px){.c{color:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media (width>=1px){.a{color:red}.c{color:blue}}.b{margin:0}
```

## prints {"mode":"copy"}: code

```
@media (min-width:1px){.a{color:red}}.b{margin:0}@media (min-width:1px){.c{color:blue}}
```
