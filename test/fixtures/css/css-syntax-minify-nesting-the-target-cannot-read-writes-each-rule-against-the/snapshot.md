## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] whitespace[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] delim[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules[0]: QualifiedRule[12,27] block[15,27]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Whitespace[13,14] value=" "
      prelude[2]: Ident[14,15] value="b"
      declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
        value: Ident[22,26] value="blue"
    rules[1]: QualifiedRule[27,43] block[30,43]
      prelude[0]: Delim[27,28] value="&"
      prelude[1]: Delim[28,29] value="."
      prelude[2]: Ident[29,30] value="x"
      declarations: Declaration[31,42] name="color" name[31,36] value[37,42]
        value: Ident[37,42] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  & b {
    color: blue;
  }
  &.x {
    color: green;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;& b{color:blue}&.x{color:green}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red}a b{color:blue}a.x{color:green}
```

## prints {"mode":"copy"}: code

```
a{color:red;& b{color:blue}&.x{color:green}}
```
