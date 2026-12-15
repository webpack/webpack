## tokenizes: tokens

```
ident[0,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] whitespace[9,10] delim[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] ident[24,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[6,32]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Whitespace[5,6] value=" "
    rules: QualifiedRule[8,30] block[15,30]
      prelude[0]: Delim[8,9] value="&"
      prelude[1]: Whitespace[9,10] value=" "
      prelude[2]: Delim[10,11] value="."
      prelude[3]: Ident[11,14] value="foo"
      prelude[4]: Whitespace[14,15] value=" "
      declarations: Declaration[17,27] name="color" name[17,22] value[24,27]
        value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
input {
  & .foo {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
input{& .foo{color:red}}
```

## prints {"mode":"copy"}: code

```
input { & .foo { color: red; } }
```
