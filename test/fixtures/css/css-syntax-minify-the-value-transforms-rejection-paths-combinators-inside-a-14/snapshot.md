## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] ident[20,21] colon[21,22] ident[22,27] whitespace[27,28] delim[28,29] whitespace[29,30] delim[30,31] ident[31,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="supports" name[1,9] block[33,47]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,33] name="selector" name[10,18]
      value[0]: Delim[19,20] value="."
      value[1]: Ident[20,21] value="a"
      value[2]: Colon[21,22] value=":"
      value[3]: Ident[22,27] value="HOVER"
      value[4]: Whitespace[27,28] value=" "
      value[5]: Delim[28,29] value=">"
      value[6]: Whitespace[29,30] value=" "
      value[7]: Delim[30,31] value="."
      value[8]: Ident[31,32] value="b"
    rules: QualifiedRule[34,46] block[35,46]
      prelude: Ident[34,35] value="c"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(.a:HOVER > .b) {
  c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(.a:HOVER>.b){c{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(.a:HOVER > .b){c{color:red}}
```
