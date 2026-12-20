## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] delim[34,35] ident[35,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] ident[50,54] right-curly-bracket[54,55] delim[55,56] ident[56,64] left-curly-bracket[64,65] ident[65,70] colon[70,71] ident[71,74] right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: AtRule[0,76] name="media" name[1,6] block[13,76]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,34] block[23,34]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,23] value="aaaaaaaa"
      declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
    rules[1]: QualifiedRule[34,55] block[43,55]
      prelude[0]: Delim[34,35] value="."
      prelude[1]: Ident[35,43] value="bbbbbbbb"
      declarations: Declaration[44,54] name="color" name[44,49] value[50,54]
        value: Ident[50,54] value="blue"
    rules[2]: QualifiedRule[55,75] block[64,75]
      prelude[0]: Delim[55,56] value="."
      prelude[1]: Ident[56,64] value="cccccccc"
      declarations: Declaration[65,74] name="color" name[65,70] value[71,74]
        value: Ident[71,74] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaaaaa {
    color: red;
  }
  .bbbbbbbb {
    color: blue;
  }
  .cccccccc {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaaaaaa{color:red}.bbbbbbbb{color:blue}.cccccccc{color:red}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaaaaa{color:red}.bbbbbbbb{color:blue}.cccccccc{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaaaaa{color:red}.bbbbbbbb{color:blue}.cccccccc{color:red}}
```
