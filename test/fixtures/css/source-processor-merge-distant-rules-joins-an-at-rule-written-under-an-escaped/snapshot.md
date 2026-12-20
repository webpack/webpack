## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,20] colon[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] at-keyword[52,61|53,61] whitespace[61,62] left-parenthesis[62,63] ident[63,72] colon[72,73] dimension[73,76|73,74|74,76]integer right-parenthesis[76,77] left-curly-bracket[77,78] delim[78,79] ident[79,80] left-curly-bracket[80,81] ident[81,86] colon[86,87] ident[87,91] right-curly-bracket[91,92] right-curly-bracket[92,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules[0]: AtRule[0,40] name="media" name[1,9] block[25,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,20] value="min-width"
      value[1]: Colon[20,21] value=":"
      value[2]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
    rules: QualifiedRule[26,39] block[28,39]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
  rules[1]: QualifiedRule[40,52] block[42,52]
    prelude[0]: Delim[40,41] value="."
    prelude[1]: Ident[41,42] value="b"
    declarations: Declaration[43,51] name="margin" name[43,49] value[50,51]
      value: Number[50,51] value=0 integer value[50,51]
  rules[2]: AtRule[52,93] name="media" name[53,61] block[77,93]
    prelude[0]: Whitespace[61,62] value=" "
    prelude[1]: SimpleBlock[62,77] value="("
      value[0]: Ident[63,72] value="min-width"
      value[1]: Colon[72,73] value=":"
      value[2]: Dimension[73,76] name="px" value=1 integer name[74,76] value[73,74]
    rules: QualifiedRule[78,92] block[80,92]
      prelude[0]: Delim[78,79] value="."
      prelude[1]: Ident[79,80] value="c"
      declarations: Declaration[81,91] name="color" name[81,86] value[87,91]
        value: Ident[87,91] value="blue"
```

## prints {"mode":"beautify"}: code

```
@\6d edia (min-width: 1px) {
  .a {
    color: red;
  }
}
.b {
  margin: 0;
}
@\6d edia (min-width: 1px) {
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
@\6d edia (min-width:1px){.a{color:red}}.b{margin:0}@\6d edia (min-width:1px){.c{color:blue}}
```
