## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] colon[13,14] ident[14,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,33] right-curly-bracket[33,34] delim[34,35] whitespace[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,48] right-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules[0]: QualifiedRule[12,34] block[22,34]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Colon[13,14] value=":"
      prelude[2]: Ident[14,22] value="autofill"
      declarations: Declaration[23,33] name="color" name[23,28] value[29,33]
        value: Ident[29,33] value="blue"
    rules[1]: QualifiedRule[34,49] block[37,49]
      prelude[0]: Delim[34,35] value="&"
      prelude[1]: Whitespace[35,36] value=" "
      prelude[2]: Ident[36,37] value="b"
      declarations: Declaration[38,48] name="color" name[38,43] value[44,48]
        value: Ident[44,48] value="teal"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  &:autofill {
    color: blue;
  }
  & b {
    color: teal;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;&:autofill{color:blue}& b{color:teal}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red}a:-webkit-autofill{color:blue}a:autofill{color:blue}a b{color:teal}
```

## prints {"mode":"copy"}: code

```
a{color:red;&:autofill{color:blue}& b{color:teal}}
```
