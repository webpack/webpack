## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,13] whitespace[13,14] ident[14,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="gap" name[2,5] value[6,21]
      value[0]: Ident[6,13] value="inherit"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,21] value="inherit"
```

## prints {"mode":"beautify"}: code

```
a {
  gap: inherit inherit;
}

```

## prints {"mode":"minify"}: code

```
a{gap:inherit inherit}
```

## prints {"mode":"copy"}: code

```
a{gap:inherit inherit}
```
