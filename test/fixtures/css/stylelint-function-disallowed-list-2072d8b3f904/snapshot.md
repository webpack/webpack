## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,24|15,23] ident[24,26] right-parenthesis[26,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="transform" name[4,13] value[15,27]
      value: Function[15,27] name="MATRIX3d" name[15,23]
        value: Ident[24,26] value="a1"
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix3d(a1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:matrix3d(a1)}
```

## prints {"mode":"copy"}: code

```
a { transform: MATRIX3d(a1); }
```
