## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] ident[20,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="supports" name[1,9] block[22,36]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,22] name="SELECTOR" name[10,18]
      value[0]: Delim[19,20] value="."
      value[1]: Ident[20,21] value="a"
    rules: QualifiedRule[23,35] block[24,35]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
        value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports SELECTOR(.a) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports SELECTOR(.a){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports SELECTOR(.a){a{color:red}}
```
