## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,21] block[10,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,10] name="local" name[1,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="x"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
  rules[1]: QualifiedRule[21,33] block[23,33]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="b"
    declarations: Declaration[24,32] name="margin" name[24,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
  rules[2]: QualifiedRule[33,46] block[35,46]
    prelude[0]: Delim[33,34] value="."
    prelude[1]: Ident[34,35] value="c"
    declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
      value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
:local(.x) {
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
:local(.x){color:red}.b{margin:0}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
:local(.x){color:red}.b{margin:0}.c{color:red}
```

## prints {"mode":"copy"}: code

```
:local(.x){color:red}.b{margin:0}.c{color:red}
```
