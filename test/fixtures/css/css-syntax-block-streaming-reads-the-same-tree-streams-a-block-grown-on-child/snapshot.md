## tokenizes: tokens

```
length 739942, sha256 0da21b2a73a596f3
ident[0,1] left-curly-bracket[1,2] ident[2,3] whitespace[3,4] ident[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] ident[7,8] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] right-curly-b
…
8,29999] ident[29999,30000] left-curly-bracket[30000,30001] right-curly-bracket[30001,30002] ident[30002,30003] colon[30003,30004] number[30004,30005]integer right-curly-bracket[30005,30006] end=30006
```

## parses: tree

```
length 1230943, sha256 2c2dfd6cb7eaaa18
Stylesheet[0,30006]
  rules: QualifiedRule[0,30006] block[1,30006]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,7] block[5,7]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]
…
   prelude[2]: Ident[29999,30000] value="c"
    declarations: Declaration[30002,30005] name="d" name[30002,30003] value[30004,30005]
      value: Number[30004,30005] value=1 integer value[30004,30005]
```

## prints {"mode":"beautify"}: code

```
length 54013, sha256 60350f3fb2b54895
a {
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {
…
}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  b c {}
  d: 1;
}
```

## prints {"mode":"minify"}: code

```
a{d:1}
```

## prints {"mode":"copy"}: code

```
length 30006, sha256 30d77dc2285626be
a{b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c
…
}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}b c{}d:1}
```
