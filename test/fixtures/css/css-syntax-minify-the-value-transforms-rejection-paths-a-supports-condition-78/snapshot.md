## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] ident[20,21] comment[21,28|23,26|21,23]/* whitespace[28,29] delim[29,30] whitespace[30,31] delim[31,32] ident[32,33] right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="supports" name[1,9] block[34,48]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,34] name="selector" name[10,18]
      value[0]: Delim[19,20] value="."
      value[1]: Ident[20,21] value="a"
      value[2]: Whitespace[28,29] value=" "
      value[3]: Delim[29,30] value=">"
      value[4]: Whitespace[30,31] value=" "
      value[5]: Delim[31,32] value="."
      value[6]: Ident[32,33] value="b"
    rules: QualifiedRule[35,47] block[36,47]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
        value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(.a/* c */  > .b) {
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
@supports selector(.a/* c */ > .b){a{color:red}}
```
