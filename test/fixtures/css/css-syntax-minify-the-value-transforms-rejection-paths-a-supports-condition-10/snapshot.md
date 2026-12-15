## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] colon[19,20] function[20,23|20,22] delim[23,24] ident[24,25] right-parenthesis[25,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="supports" name[1,9] block[27,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,27] name="selector" name[10,18]
      value[0]: Colon[19,20] value=":"
      value[1]: Function[20,26] name="IS" name[20,22]
        value[0]: Delim[23,24] value="."
        value[1]: Ident[24,25] value="a"
    rules: QualifiedRule[28,40] block[29,40]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(:is(.a)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(:IS(.a)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(:IS(.a)){a{color:red}}
```
