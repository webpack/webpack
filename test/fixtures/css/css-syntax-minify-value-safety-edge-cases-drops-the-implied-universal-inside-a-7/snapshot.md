## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,19|10,18] delim[19,20] delim[20,21] ident[21,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,27] colon[27,28] ident[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: AtRule[0,31] name="supports" name[1,9] block[23,31]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,23] name="selector" name[10,18]
      value[0]: Delim[19,20] value="*"
      value[1]: Delim[20,21] value="."
      value[2]: Ident[21,22] value="a"
    rules: QualifiedRule[24,30] block[25,30]
      prelude: Ident[24,25] value="b"
      declarations: Declaration[26,29] name="c" name[26,27] value[28,29]
        value: Ident[28,29] value="d"
```

## prints {"mode":"beautify"}: code

```
@supports selector(*.a) {
  b {
    c: d;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports selector(*.a){b{c:d}}
```

## prints {"mode":"copy"}: code

```
@supports selector(*.a){b{c:d}}
```
