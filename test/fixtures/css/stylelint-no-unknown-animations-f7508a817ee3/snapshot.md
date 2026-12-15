## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="animation-name" name[4,18] value[20,27]
      value: Ident[20,27] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: inherit;
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:inherit}
```

## prints {"mode":"copy"}: code

```
a { animation-name: inherit; }
```
