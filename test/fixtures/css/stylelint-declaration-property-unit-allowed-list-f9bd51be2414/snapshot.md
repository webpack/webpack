## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="font-size" name[4,13] value[15,29]
      value: Ident[15,29] value="--some-fs-1rem"
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: --some-fs-1rem;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:--some-fs-1rem}
```

## prints {"mode":"copy"}: code

```
a { font-size: --some-fs-1rem; }
```
