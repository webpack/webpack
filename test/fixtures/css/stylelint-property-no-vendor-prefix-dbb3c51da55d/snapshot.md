## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,26] colon[26,27] whitespace[27,28] ident[28,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="-webkit-font-smoothing" name[4,26] value[28,39]
      value: Ident[28,39] value="antialiased"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-font-smoothing: antialiased;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-font-smoothing:antialiased}
```

## prints {"mode":"copy"}: code

```
a { -webkit-font-smoothing: antialiased; }
```
