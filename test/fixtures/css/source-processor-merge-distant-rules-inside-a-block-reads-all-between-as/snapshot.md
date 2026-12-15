## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] semicolon[33,34] ident[34,44] colon[44,45] ident[45,49] right-curly-bracket[49,50] delim[50,51] ident[51,59] left-curly-bracket[59,60] ident[60,63] colon[63,64] ident[64,69] right-curly-bracket[69,70] delim[70,71] ident[71,79] left-curly-bracket[79,80] ident[80,85] colon[85,86] ident[86,89] semicolon[89,90] ident[90,100] colon[100,101] ident[101,105] right-curly-bracket[105,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
  rules: AtRule[0,107] name="media" name[1,6] block[13,107]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules[0]: QualifiedRule[14,50] block[23,50]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,23] value="aaaaaaaa"
      declarations[0]: Declaration[24,33] name="color" name[24,29] value[30,33]
        value: Ident[30,33] value="red"
      declarations[1]: Declaration[34,49] name="background" name[34,44] value[45,49]
        value: Ident[45,49] value="blue"
    rules[1]: QualifiedRule[50,70] block[59,70]
      prelude[0]: Delim[50,51] value="."
      prelude[1]: Ident[51,59] value="bbbbbbbb"
      declarations: Declaration[60,69] name="all" name[60,63] value[64,69]
        value: Ident[64,69] value="unset"
    rules[2]: QualifiedRule[70,106] block[79,106]
      prelude[0]: Delim[70,71] value="."
      prelude[1]: Ident[71,79] value="cccccccc"
      declarations[0]: Declaration[80,89] name="color" name[80,85] value[86,89]
        value: Ident[86,89] value="red"
      declarations[1]: Declaration[90,105] name="background" name[90,100] value[101,105]
        value: Ident[101,105] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .aaaaaaaa {
    color: red;
    background: blue;
  }
  .bbbbbbbb {
    all: unset;
  }
  .cccccccc {
    color: red;
    background: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}.bbbbbbbb{all:unset}.cccccccc{color:red;background:blue}}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}.bbbbbbbb{all:unset}.cccccccc{color:red;background:blue}}
```

## prints {"mode":"copy"}: code

```
@media screen{.aaaaaaaa{color:red;background:blue}.bbbbbbbb{all:unset}.cccccccc{color:red;background:blue}}
```
