## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] ident[20,21] whitespace[21,22] delim[22,23] ident[23,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="supports" name[1,9] block[25,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,25] name="selector" name[10,18]
      value[0]: Delim[19,20] value="."
      value[1]: Ident[20,21] value="a"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Delim[22,23] value="."
      value[4]: Ident[23,24] value="b"
    rules: QualifiedRule[26,38] block[27,38]
      prelude: Ident[26,27] value="a"
      declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
        value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(.a .b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(.a .b){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(.a .b){a{color:red}}
```
