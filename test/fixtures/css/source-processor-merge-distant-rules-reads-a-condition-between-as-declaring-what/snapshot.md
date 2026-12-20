## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,25] left-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] number[35,36]integer right-curly-bracket[36,37] right-curly-bracket[37,38] delim[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,38] name="media" name[14,19] block[25,38]
    prelude[0]: Whitespace[19,20] value=" "
    prelude[1]: Ident[20,25] value="print"
    rules: QualifiedRule[26,37] block[28,37]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="x"
      declarations: Declaration[29,36] name="width" name[29,34] value[35,36]
        value: Number[35,36] value=0 integer value[35,36]
  rules[2]: QualifiedRule[38,51] block[40,51]
    prelude[0]: Delim[38,39] value="."
    prelude[1]: Ident[39,40] value="c"
    declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
      value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@media print {
  .x {
    width: 0;
  }
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@media print{.x{width:0}}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a,.c{color:red}@media print{.x{width:0}}
```

## prints {"mode":"copy"}: code

```
.a{color:red}@media print{.x{width:0}}.c{color:red}
```
