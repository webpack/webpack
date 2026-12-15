## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,20] colon[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,48] colon[48,49] ident[49,54] right-curly-bracket[54,55] at-keyword[55,64|56,64] whitespace[64,65] left-parenthesis[65,66] ident[66,75] colon[75,76] dimension[76,79|76,77|77,79]integer right-parenthesis[79,80] left-curly-bracket[80,81] delim[81,82] ident[82,83] left-curly-bracket[83,84] ident[84,89] colon[89,90] ident[90,94] right-curly-bracket[94,95] right-curly-bracket[95,96] end=96
```

## parses: tree

```
Stylesheet[0,96]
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
  rules[1]: QualifiedRule[40,55] block[42,55]
    prelude[0]: Delim[40,41] value="."
    prelude[1]: Ident[41,42] value="b"
    declarations: Declaration[43,54] name="color" name[43,48] value[49,54]
      value: Ident[49,54] value="green"
  rules[2]: AtRule[55,96] name="media" name[56,64] block[80,96]
    prelude[0]: Whitespace[64,65] value=" "
    prelude[1]: SimpleBlock[65,80] value="("
      value[0]: Ident[66,75] value="min-width"
      value[1]: Colon[75,76] value=":"
      value[2]: Dimension[76,79] name="px" value=1 integer name[77,79] value[76,77]
    rules: QualifiedRule[81,95] block[83,95]
      prelude[0]: Delim[81,82] value="."
      prelude[1]: Ident[82,83] value="c"
      declarations: Declaration[84,94] name="color" name[84,89] value[90,94]
        value: Ident[90,94] value="blue"
```

## prints {"mode":"beautify"}: code

```
@\6d edia (min-width: 1px) {
  .a {
    color: red;
  }
}
.b {
  color: green;
}
@\6d edia (min-width: 1px) {
  .c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px){.a{color:red}}.b{color:green}@media (width>=1px){.c{color:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media (width>=1px){.a{color:red}}.b{color:green}@media (width>=1px){.c{color:blue}}
```

## prints {"mode":"copy"}: code

```
@\6d edia (min-width:1px){.a{color:red}}.b{color:green}@\6d edia (min-width:1px){.c{color:blue}}
```
