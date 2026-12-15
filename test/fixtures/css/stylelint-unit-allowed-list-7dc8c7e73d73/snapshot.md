## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="font-size" name[4,13] value[15,30]
      value: Ident[15,30] value="--some-fs-10rem"
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: --some-fs-10rem;
}

```

## prints {"mode":"minify"}: code

```
a{font-size:--some-fs-10rem}
```

## prints {"mode":"copy"}: code

```
a { font-size: --some-fs-10rem; }
```
