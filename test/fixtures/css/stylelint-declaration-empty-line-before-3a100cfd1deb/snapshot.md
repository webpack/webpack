## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] at-keyword[6,12|7,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,23] ident[23,28] colon[28,29] whitespace[29,30] ident[30,33] semicolon[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
length 445, sha256 97b893e8a420e74c
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[6,19] name="media" name[7,12] block[17,19]
  
…
     prelude[1]: Ident[13,16] value="all"
      prelude[2]: Whitespace[16,17] value=" "
    declarations: Declaration[23,33] name="color" name[23,28] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media all {
  }
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
"a {\r\n @media all {} \r\n color: red;}"
```
