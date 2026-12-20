## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] colon[19,20] function[20,23|20,22] whitespace[23,24] delim[24,25] ident[25,26] whitespace[26,27] delim[27,28] whitespace[28,29] delim[29,30] ident[30,31] whitespace[31,32] right-parenthesis[32,33] right-parenthesis[33,34] left-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] ident[43,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="supports" name[1,9] block[34,48]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,34] name="selector" name[10,18]
      value[0]: Colon[19,20] value=":"
      value[1]: Function[20,33] name="IS" name[20,22]
        value[0]: Whitespace[23,24] value=" "
        value[1]: Delim[24,25] value="."
        value[2]: Ident[25,26] value="a"
        value[3]: Whitespace[26,27] value=" "
        value[4]: Delim[27,28] value=">"
        value[5]: Whitespace[28,29] value=" "
        value[6]: Delim[29,30] value="."
        value[7]: Ident[30,31] value="b"
        value[8]: Whitespace[31,32] value=" "
    rules: QualifiedRule[35,47] block[36,47]
      prelude: Ident[35,36] value="a"
      declarations: Declaration[37,46] name="color" name[37,42] value[43,46]
        value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(:IS(.a > .b)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(:IS(.a>.b)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(:IS( .a > .b )){a{color:red}}
```
