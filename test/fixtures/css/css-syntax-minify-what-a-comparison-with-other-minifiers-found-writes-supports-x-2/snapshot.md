## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,14] colon[14,15] ident[15,19] right-parenthesis[19,20] left-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="supports" name[1,9] block[20,28]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,20] value="("
      value[0]: Ident[11,14] value="--x"
      value[1]: Colon[14,15] value=":"
      value[2]: Ident[15,19] value="a(b"
    rules: QualifiedRule[21,27] block[22,27]
      prelude: Ident[21,22] value="a"
      declarations: Declaration[23,26] name="x" name[23,24] value[25,26]
        value: Number[25,26] value=1 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
@supports (--x: a\(b) {
  a {
    x: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(--x:a\(b){a{x:1}}
```

## prints {"mode":"copy"}: code

```
@supports (--x:a\(b){a{x:1}}
```
