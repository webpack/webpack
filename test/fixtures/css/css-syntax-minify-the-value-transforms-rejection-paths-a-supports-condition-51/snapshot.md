## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] colon[19,20] function[20,30|20,29] dimension[30,33|30,32|32,33]integer number[33,36]integer right-parenthesis[36,37] right-parenthesis[37,38] left-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="supports" name[1,9] block[38,52]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,38] name="selector" name[10,18]
      value[0]: Colon[19,20] value=":"
      value[1]: Function[20,37] name="nth-child" name[20,29]
        value[0]: Dimension[30,33] name="n" value=2 integer name[32,33] value[30,32]
        value[1]: Number[33,36] value=1 integer value[33,36]
    rules: QualifiedRule[39,51] block[40,51]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,50] name="color" name[41,46] value[47,50]
        value: Ident[47,50] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(:nth-child(+2n + 01)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(:nth-child(+2n+01)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(:nth-child(+2n+01)){a{color:red}}
```
