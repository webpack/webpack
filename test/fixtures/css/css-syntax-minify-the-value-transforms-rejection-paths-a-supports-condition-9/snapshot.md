## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] colon[19,20] ident[20,25] right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="supports" name[1,9] block[26,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,26] name="selector" name[10,18]
      value[0]: Colon[19,20] value=":"
      value[1]: Ident[20,25] value="HOVER"
    rules: QualifiedRule[27,39] block[28,39]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(:hover) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(:HOVER){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(:HOVER){a{color:red}}
```
