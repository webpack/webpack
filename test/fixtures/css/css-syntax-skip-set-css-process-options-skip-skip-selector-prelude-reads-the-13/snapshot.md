## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] whitespace[16,17] delim[17,18] ident[18,19] whitespace[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[13,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    rules: QualifiedRule[14,33] block[22,33]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      prelude[2]: Whitespace[16,17] value=" "
      prelude[3]: Delim[17,18] value="."
      prelude[4]: Ident[18,19] value="b"
      prelude[5]: Whitespace[19,20] value=" "
      prelude[6]: Delim[20,21] value="."
      prelude[7]: Ident[21,22] value="c"
      declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
        value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
@media screen {
  .a .b .c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media screen{.a .b .c{color:red}}
```

## prints {"mode":"copy"}: code

```
@media screen{.a .b .c{color:red}}
```
