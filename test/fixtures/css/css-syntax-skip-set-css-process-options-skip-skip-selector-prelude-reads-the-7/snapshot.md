## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] ident[13,14] whitespace[14,15] delim[15,16] ident[16,17] whitespace[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: QualifiedRule[12,32] block[20,32]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="b"
      prelude[2]: Whitespace[14,15] value=" "
      prelude[3]: Delim[15,16] value="."
      prelude[4]: Ident[16,17] value="c"
      prelude[5]: Whitespace[17,18] value=" "
      prelude[6]: Delim[18,19] value="."
      prelude[7]: Ident[19,20] value="d"
      declarations: Declaration[21,31] name="color" name[21,26] value[27,31]
        value: Ident[27,31] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  .b .c .d {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;.b .c .d{color:blue}}
```

## prints {"mode":"copy"}: code

```
a{color:red;.b .c .d{color:blue}}
```
