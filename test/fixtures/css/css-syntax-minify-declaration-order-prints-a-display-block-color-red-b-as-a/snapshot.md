## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] semicolon[15,16] ident[16,21] colon[21,22] ident[22,25] semicolon[25,26] delim[26,27] whitespace[27,28] ident[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="display" name[2,9] value[10,15]
      value: Ident[10,15] value="block"
    declarations[1]: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
    rules: QualifiedRule[26,31] block[29,31]
      prelude[0]: Delim[26,27] value="&"
      prelude[1]: Whitespace[27,28] value=" "
      prelude[2]: Ident[28,29] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
  color: red;
  & b {
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:red;display:block}
```

## prints {"mode":"copy"}: code

```
a{display:block;color:red;& b{}}
```
