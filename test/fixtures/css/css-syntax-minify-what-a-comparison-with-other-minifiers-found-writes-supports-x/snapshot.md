## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] left-parenthesis[11,12] ident[12,15] colon[15,16] ident[16,20] right-parenthesis[20,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="supports" name[1,9] block[22,30]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,22] value="("
      value: SimpleBlock[11,21] value="("
        value[0]: Ident[12,15] value="--x"
        value[1]: Colon[15,16] value=":"
        value[2]: Ident[16,20] value="a(b"
    rules: QualifiedRule[23,29] block[24,29]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,28] name="x" name[25,26] value[27,28]
        value: Number[27,28] value=1 integer value[27,28]
```

## prints {"mode":"beautify"}: code

```
@supports ((--x: a\(b)) {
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
@supports ((--x:a\(b)){a{x:1}}
```
