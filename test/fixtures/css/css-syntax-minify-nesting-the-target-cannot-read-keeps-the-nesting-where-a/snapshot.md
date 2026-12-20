## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] whitespace[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[27,38] name="color" name[27,32] value[33,38]
      value: Ident[33,38] value="green"
    rules: QualifiedRule[12,27] block[15,27]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Whitespace[13,14] value=" "
      prelude[2]: Ident[14,15] value="b"
      declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
        value: Ident[22,26] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  & b {
    color: blue;
  }
  color: green;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;& b{color:blue}color:green}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red;& b{color:blue}color:green}
```

## prints {"mode":"copy"}: code

```
a{color:red;& b{color:blue}color:green}
```
