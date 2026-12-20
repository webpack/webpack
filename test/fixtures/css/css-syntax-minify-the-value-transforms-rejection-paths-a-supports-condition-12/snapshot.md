## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] ident[20,21] whitespace[21,22] delim[22,23] delim[23,24] whitespace[24,25] delim[25,26] ident[26,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="supports" name[1,9] block[28,42]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,28] name="selector" name[10,18]
      value[0]: Delim[19,20] value="."
      value[1]: Ident[20,21] value="a"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Delim[22,23] value="|"
      value[4]: Delim[23,24] value="|"
      value[5]: Whitespace[24,25] value=" "
      value[6]: Delim[25,26] value="."
      value[7]: Ident[26,27] value="b"
    rules: QualifiedRule[29,41] block[30,41]
      prelude: Ident[29,30] value="a"
      declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
        value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports selector(.a || .b) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(.a || .b){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports selector(.a || .b){a{color:red}}
```
