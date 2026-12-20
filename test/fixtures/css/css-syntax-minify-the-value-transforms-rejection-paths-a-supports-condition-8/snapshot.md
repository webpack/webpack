## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] colon[19,20] colon[20,21] ident[21,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="supports" name[1,9] block[28,42]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,28] name="selector" name[10,18]
      value[0]: Colon[19,20] value=":"
      value[1]: Colon[20,21] value=":"
      value[2]: Ident[21,27] value="BEFORE"
    rules: QualifiedRule[29,41] block[30,41]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(::BEFORE) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(::BEFORE){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(::BEFORE){a{color:red}}
```
