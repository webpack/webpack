## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] ident[19,20] colon[20,21] function[21,25|21,24] whitespace[25,26] delim[26,27] whitespace[27,28] ident[28,29] whitespace[29,30] right-parenthesis[30,31] right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,40] colon[40,41] ident[41,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="supports" name[1,9] block[32,46]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,32] name="selector" name[10,18]
      value[0]: Ident[19,20] value="a"
      value[1]: Colon[20,21] value=":"
      value[2]: Function[21,31] name="has" name[21,24]
        value[0]: Whitespace[25,26] value=" "
        value[1]: Delim[26,27] value=">"
        value[2]: Whitespace[27,28] value=" "
        value[3]: Ident[28,29] value="b"
        value[4]: Whitespace[29,30] value=" "
    rules: QualifiedRule[33,45] block[34,45]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,44] name="color" name[35,40] value[41,44]
        value: Ident[41,44] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(a:has(> b)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(a:has(>b)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(a:has( > b )){a{color:red}}
```
