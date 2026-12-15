## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] comma[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,20] colon[20,21] whitespace[21,22] ident[22,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,30] block[9,30]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Comma[5,6] value=","
      prelude[2]: Whitespace[6,7] value=" "
      prelude[3]: Delim[7,8] value="&"
      prelude[4]: Whitespace[8,9] value=" "
      rules: QualifiedRule[11,28] block[13,28]
        prelude[0]: Ident[11,12] value="i"
        prelude[1]: Whitespace[12,13] value=" "
        declarations: Declaration[15,25] name="color" name[15,20] value[22,25]
          value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  b,
  & {
    i {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{&,b{i{color:red}}}
```

## prints {"mode":"copy"}: code

```
a { b, & { i { color: red; } } }
```
