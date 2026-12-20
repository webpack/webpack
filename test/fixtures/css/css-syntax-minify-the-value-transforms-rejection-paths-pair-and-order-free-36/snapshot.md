## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,22] semicolon[22,23] ident[23,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="align-content" name[2,15] value[16,22]
      value: Ident[16,22] value="center"
    declarations[1]: Declaration[23,42] name="justify-content" name[23,38] value[39,42]
      value: Ident[39,42] value="end"
```

## prints {"mode":"beautify"}: code

```
a {
  align-content: center;
  justify-content: end;
}

```

## prints {"mode":"minify"}: code

```
a{place-content:center end}
```

## prints {"mode":"copy"}: code

```
a{align-content:center;justify-content:end}
```
