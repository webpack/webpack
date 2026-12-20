## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,28] ident[28,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="grid-template-areas" name[4,23] value[28,32]
      value: Ident[28,32] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: none;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:none}
```

## prints {"mode":"copy"}: code

```
a { grid-template-areas:    none; }
```
