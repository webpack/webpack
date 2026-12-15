## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] right-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules[0]: AtRule[0,28] name="media" name[1,6] block[13,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,27] block[16,27]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
  rules[1]: QualifiedRule[28,34] block[29,34]
    prelude: Ident[28,29] value="b"
    declarations: Declaration[30,33] name="y" name[30,31] value[32,33]
      value: Number[32,33] value=2 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .a {
    color: red;
  }
}
b {
  y: 2;
}

```

## prints {"mode":"minify"}: code

```
@media screen{.a{color:red}}b{y:2}
```

## prints {"mode":"copy"}: code

```
@media screen{.a{color:red}}b{y:2}
```
