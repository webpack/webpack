## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] right-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules[0]: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,15] block[4,15]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="x"
      declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
        value: Ident[11,14] value="red"
  rules[1]: QualifiedRule[16,32] block[17,32]
    prelude: Ident[16,17] value="b"
    rules: QualifiedRule[18,31] block[20,31]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="y"
      declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
        value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  .x {
    color: red;
  }
}
b {
  .y {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{.x{color:red}}b{.y{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a .x,b .y{color:red}
```

## prints {"mode":"copy"}: code

```
a{.x{color:red}}b{.y{color:red}}
```
