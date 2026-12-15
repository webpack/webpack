## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[18,23]
    prelude[0]: Ident[0,3] value="DIV"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,18] value="linearGradient"
    declarations: Declaration[19,22] name="a" name[19,20] value[21,22]
      value: Ident[21,22] value="b"
```

## prints {"mode":"beautify"}: code

```
DIV linearGradient {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
DIV linearGradient{a:b}
```

## prints {"mode":"copy"}: code

```
DIV linearGradient{a:b}
```
