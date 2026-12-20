## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] ident[20,21] whitespace[21,22] comma[22,23] whitespace[23,24] delim[24,25] ident[25,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="supports" name[1,9] block[27,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,27] name="selector" name[10,18]
      value[0]: Delim[19,20] value="."
      value[1]: Ident[20,21] value="a"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Comma[22,23] value=","
      value[4]: Whitespace[23,24] value=" "
      value[5]: Delim[24,25] value="."
      value[6]: Ident[25,26] value="b"
    rules: QualifiedRule[28,40] block[29,40]
      prelude: Ident[28,29] value="a"
      declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
        value: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(
  .a,
  .b
) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(.a,.b){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(.a , .b){a{color:red}}
```
