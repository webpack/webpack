## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] delim[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: QualifiedRule[0,30] block[19,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,19] value="-webkit-scrollbar"
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
  rules[1]: QualifiedRule[30,42] block[32,42]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="b"
    declarations: Declaration[33,41] name="margin" name[33,39] value[40,41]
      value: Number[40,41] value=0 integer value[40,41]
  rules[2]: QualifiedRule[42,55] block[44,55]
    prelude[0]: Delim[42,43] value="."
    prelude[1]: Ident[43,44] value="c"
    declarations: Declaration[45,54] name="color" name[45,50] value[51,54]
      value: Ident[51,54] value="red"
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar {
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
::-webkit-scrollbar{color:red}.b{margin:0}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
::-webkit-scrollbar{color:red}.b{margin:0}.c{color:red}
```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar{color:red}.b{margin:0}.c{color:red}
```
