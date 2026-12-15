## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] colon[13,14] ident[14,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: QualifiedRule[12,34] block[22,34]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Colon[13,14] value=":"
      prelude[2]: Ident[14,22] value="autofill"
      declarations: Declaration[23,33] name="color" name[23,28] value[29,33]
        value: Ident[29,33] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  &:autofill {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;&:autofill{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red}a:-webkit-autofill{color:blue}a:autofill{color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red;&:autofill{color:blue}}
```
