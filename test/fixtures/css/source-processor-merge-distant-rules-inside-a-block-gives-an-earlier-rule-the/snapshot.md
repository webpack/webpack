## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] delim[50,51] ident[51,59] left-curly-bracket[59,60] ident[60,66] colon[66,67] number[67,68]integer right-curly-bracket[68,69] delim[69,70] ident[70,78] left-curly-bracket[78,79] ident[79,84] colon[84,85] ident[85,88] semicolon[88,89] ident[89,99] colon[99,100] ident[100,104] right-curly-bracket[104,105] right-curly-bracket[105,106] end=106
```

## parses: tree

```
Stylesheet[0,106]
  rules: AtRule[0,106] name="media" name[1,6] block[13,106]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,50] block[23,50]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,23] value="aaaaaaaa"
      declarations[0]: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
      declarations[1]: Declaration[34,49] name="background" name[34,44] value[45,49]
        value: Ident[45,49] value="blue"
    rules[1]: QualifiedRule[50,69] block[59,69]
      prelude[0]: Delim[50,51] value="."
      prelude[1]: Ident[51,59] value="bbbbbbbb"
      declarations: Declaration[60,68] name="margin" name[60,66] value[67,68]
        value: Number[67,68] value=0 integer value[67,68]
    rules[2]: QualifiedRule[69,105] block[78,105]
      prelude[0]: Delim[69,70] value="."
      prelude[1]: Ident[70,78] value="cccccccc"
      declarations[0]: Declaration[79,88] name="color" name[79,84] value[85,88]
        value: Ident[85,88] value="red"
      declarations[1]: Declaration[89,104] name="background" name[89,99] value[100,104]
        value: Ident[100,104] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaaaaa {
    color: red;
    background: blue;
  }
  .bbbbbbbb {
    margin: 0;
  }
  .cccccccc {
    color: red;
    background: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}.bbbbbbbb{margin:0}.cccccccc{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaaaaa,.cccccccc{color:red;background:blue}.bbbbbbbb{margin:0}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}.bbbbbbbb{margin:0}.cccccccc{color:red;background:blue}}
```
