## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] delim[50,51] ident[51,59] left-curly-bracket[59,60] right-curly-bracket[60,61] delim[61,62] ident[62,70] left-curly-bracket[70,71] ident[71,76] colon[76,77] ident[77,80] semicolon[80,81] ident[81,91] colon[91,92] ident[92,96] right-curly-bracket[96,97] right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: AtRule[0,98] name="media" name[1,6] block[13,98]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,50] block[23,50]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,23] value="aaaaaaaa"
      declarations[0]: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
      declarations[1]: Declaration[34,49] name="background" name[34,44] value[45,49]
        value: Ident[45,49] value="blue"
    rules[1]: QualifiedRule[50,61] block[59,61]
      prelude[0]: Delim[50,51] value="."
      prelude[1]: Ident[51,59] value="bbbbbbbb"
    rules[2]: QualifiedRule[61,97] block[70,97]
      prelude[0]: Delim[61,62] value="."
      prelude[1]: Ident[62,70] value="cccccccc"
      declarations[0]: Declaration[71,80] name="color" name[71,76] value[77,80]
        value: Ident[77,80] value="red"
      declarations[1]: Declaration[81,96] name="background" name[81,91] value[92,96]
        value: Ident[92,96] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaaaaa {
    color: red;
    background: blue;
  }
  .bbbbbbbb {
  }
  .cccccccc {
    color: red;
    background: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaaaaaa,.cccccccc{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaaaaa,.cccccccc{color:red;background:blue}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}.bbbbbbbb{}.cccccccc{color:red;background:blue}}
```
