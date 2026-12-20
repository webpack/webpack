## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,19] colon[19,20] ident[20,25] right-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,26] block[15,26]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="b"
    declarations: Declaration[16,25] name="all" name[16,19] value[20,25]
      value: Ident[20,25] value="unset"
  rules[2]: QualifiedRule[26,39] block[28,39]
    prelude[0]: Delim[26,27] value="."
    prelude[1]: Ident[27,28] value="c"
    declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  all: unset;
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.b{all:unset}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}.b{all:unset}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.b{all:unset}.c{color:red}
```
