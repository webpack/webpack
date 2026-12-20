## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] colon[19,20] function[20,23|20,22] delim[23,24] ident[24,25] right-parenthesis[25,26] right-parenthesis[26,27] left-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] number[33,34]integer right-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="supports" name[1,9] block[27,36]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,27] name="selector" name[10,18]
      value[0]: Colon[19,20] value=":"
      value[1]: Function[20,26] name="is" name[20,22]
        value[0]: Delim[23,24] value="."
        value[1]: Ident[24,25] value="a"
    rules: QualifiedRule[28,35] block[30,35]
      prelude[0]: Delim[28,29] value="."
      prelude[1]: Ident[29,30] value="b"
      declarations: Declaration[31,34] name="x" name[31,32] value[33,34]
        value: Number[33,34] value=1 integer value[33,34]
```

## prints {"mode":"beautify"}: code

```
@supports selector(:is(.a)) {
  .b {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(:is(.a)){.b{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports selector(:is(.a)){.b{x:1}}
```
