## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] ident[19,21] whitespace[21,22] delim[22,23] whitespace[23,24] ident[24,25] right-parenthesis[25,26] left-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="supports" name[1,9] block[26,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,26] name="selector" name[10,18]
      value[0]: Ident[19,21] value="ns"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Delim[22,23] value="|"
      value[3]: Whitespace[23,24] value=" "
      value[4]: Ident[24,25] value="a"
    rules: QualifiedRule[27,39] block[28,39]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(ns | a) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(ns | a){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(ns | a){a{color:red}}
```
