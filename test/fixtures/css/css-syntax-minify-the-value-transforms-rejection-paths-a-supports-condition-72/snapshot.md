## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] whitespace[19,20] delim[20,21] ident[21,22] whitespace[22,24] delim[24,25] whitespace[25,27] delim[27,28] ident[28,29] whitespace[29,30] right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] ident[40,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="supports" name[1,9] block[31,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,31] name="selector" name[10,18]
      value[0]: Whitespace[19,20] value=" "
      value[1]: Delim[20,21] value="."
      value[2]: Ident[21,22] value="a"
      value[3]: Whitespace[22,24] value="  "
      value[4]: Delim[24,25] value=">"
      value[5]: Whitespace[25,27] value="  "
      value[6]: Delim[27,28] value="."
      value[7]: Ident[28,29] value="b"
      value[8]: Whitespace[29,30] value=" "
    rules: QualifiedRule[32,44] block[33,44]
      prelude: Ident[32,33] value="a"
      declarations: Declaration[34,43] name="color" name[34,39] value[40,43]
        value: Ident[40,43] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(.a > .b) {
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
@supports selector( .a  >  .b ){a{color:red}}
```
