## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] delim[43,44] ident[44,49] left-curly-bracket[49,50] ident[50,55] colon[55,56] ident[56,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="media" name[1,6] block[13,61]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,31] block[20,31]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,20] value="aaaaa"
      declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
        value: Ident[27,30] value="red"
    rules[1]: QualifiedRule[31,43] block[33,43]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="b"
      declarations: Declaration[34,42] name="margin" name[34,40] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
    rules[2]: QualifiedRule[43,60] block[49,60]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,49] value="ccccc"
      declarations: Declaration[50,59] name="color" name[50,55] value[56,59]
        value: Ident[56,59] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaa {
    color: red;
  }
  .b {
    margin: 0;
  }
  .ccccc {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaaa{color:red}.b{margin:0}.ccccc{color:red}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaa{color:red}.b{margin:0}.ccccc{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaa{color:red}.b{margin:0}.ccccc{color:red}}
```
