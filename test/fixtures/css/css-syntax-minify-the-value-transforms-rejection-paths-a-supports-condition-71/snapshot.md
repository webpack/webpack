## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,22|10,21] delim[22,23] ident[23,27] whitespace[27,28] delim[28,29] whitespace[29,30] delim[30,31] ident[31,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="supports" name[1,9] block[33,47]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,33] name="selector" name[10,21]
      value[0]: Delim[22,23] value="."
      value[1]: Ident[23,27] value="a"
      value[2]: Whitespace[27,28] value=" "
      value[3]: Delim[28,29] value=">"
      value[4]: Whitespace[29,30] value=" "
      value[5]: Delim[30,31] value="."
      value[6]: Ident[31,32] value="b"
    rules: QualifiedRule[34,46] block[35,46]
      prelude: Ident[34,35] value="a"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports sel\65 ctor(.\61  > .b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(.a>.b){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports sel\65 ctor(.\61  > .b){a{color:red}}
```
