## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] whitespace[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] right-curly-bracket[16,17] ident[17,18] left-curly-bracket[18,19] delim[19,20] whitespace[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules[0]: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="x"
    rules: QualifiedRule[2,16] block[5,16]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Whitespace[3,4] value=" "
      prelude[2]: Ident[4,5] value="a"
      declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
  rules[1]: QualifiedRule[17,35] block[18,35]
    prelude: Ident[17,18] value="y"
    rules: QualifiedRule[19,34] block[22,34]
      prelude[0]: Delim[19,20] value="&"
      prelude[1]: Whitespace[20,21] value=" "
      prelude[2]: Ident[21,22] value="b"
      declarations: Declaration[23,33] name="color" name[23,28] value[29,33]
        value: Ident[29,33] value="blue"
```

## prints {"mode":"beautify"}: code

```
x {
  & a {
    color: red;
  }
}
y {
  & b {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
x{& a{color:red}}y{& b{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
x a{color:red}y b{color:blue}
```

## prints {"mode":"copy"}: code

```
x{& a{color:red}}y{& b{color:blue}}
```
