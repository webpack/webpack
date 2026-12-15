## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="counter-increment" name[4,21] value[23,30]
      value: Ident[23,30] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  counter-increment: inherit;
}

```

## prints {"mode":"minify"}: code

```
a{counter-increment:inherit}
```

## prints {"mode":"copy"}: code

```
a { counter-increment: inherit; }
```
