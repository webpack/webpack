## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] at-keyword[6,12|7,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] semicolon[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
length 445, sha256 aeeafc8d5c1b2b6f
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[6,19] name="media" name[7,12] block[17,19]
  
…
     prelude[1]: Ident[13,16] value="all"
      prelude[2]: Whitespace[16,17] value=" "
    declarations: Declaration[25,35] name="color" name[25,30] value[32,35]
      value: Ident[32,35] value="red"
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
"a {\r\n @media all {} \r\n\r\n color: red;}"
```
