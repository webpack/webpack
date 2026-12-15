## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] delim[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,18] value="-moz-placeholder"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
  rules[1]: QualifiedRule[29,41] block[31,41]
    prelude[0]: Delim[29,30] value="."
    prelude[1]: Ident[30,31] value="b"
    declarations: Declaration[32,40] name="margin" name[32,38] value[39,40]
      value: Number[39,40] value=0 integer value[39,40]
  rules[2]: QualifiedRule[41,54] block[43,54]
    prelude[0]: Delim[41,42] value="."
    prelude[1]: Ident[42,43] value="c"
    declarations: Declaration[44,53] name="color" name[44,49] value[50,53]
      value: Ident[50,53] value="red"
```

## prints {"mode":"beautify"}: code

```
::-moz-placeholder {
  color: red;
}
.b {
  margin: 0;
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::-moz-placeholder{color:red}.b{margin:0}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
::-moz-placeholder{color:red}.b{margin:0}.c{color:red}
```

## prints {"mode":"copy"}: code

```
::-moz-placeholder{color:red}.b{margin:0}.c{color:red}
```
