## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] delim[20,21] ident[21,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="supports" name[1,9] block[23,37]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,23] name="selector" name[10,18]
      value[0]: Delim[19,20] value="*"
      value[1]: Delim[20,21] value="."
      value[2]: Ident[21,22] value="a"
    rules: QualifiedRule[24,36] block[25,36]
      prelude: Ident[24,25] value="a"
      declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
        value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(*.a) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(*.a){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(*.a){a{color:red}}
```
