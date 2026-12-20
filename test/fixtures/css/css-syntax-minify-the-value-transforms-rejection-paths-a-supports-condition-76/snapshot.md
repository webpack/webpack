## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] ident[20,21] whitespace[21,22] delim[22,23] whitespace[23,24] delim[24,25] ident[25,26] whitespace[26,27] delim[27,28] whitespace[28,29] delim[29,30] ident[30,31] right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="supports" name[1,9] block[32,46]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,32] name="selector" name[10,18]
      value[0]: Delim[19,20] value="."
      value[1]: Ident[20,21] value="a"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Delim[22,23] value="+"
      value[4]: Whitespace[23,24] value=" "
      value[5]: Delim[24,25] value="."
      value[6]: Ident[25,26] value="b"
      value[7]: Whitespace[26,27] value=" "
      value[8]: Delim[27,28] value="~"
      value[9]: Whitespace[28,29] value=" "
      value[10]: Delim[29,30] value="."
      value[11]: Ident[30,31] value="c"
    rules: QualifiedRule[33,45] block[34,45]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
        value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(.a + .b ~ .c) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(.a+.b~.c){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(.a + .b ~ .c){a{color:red}}
```
