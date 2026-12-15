## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,21] semicolon[21,22] ident[22,35] colon[35,36] ident[36,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="justify-content" name[2,17] value[18,21]
      value: Ident[18,21] value="end"
    declarations[1]: Declaration[22,42] name="align-content" name[22,35] value[36,42]
      value: Ident[36,42] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  justify-content: end;
  align-content: center;
}

```

## prints {"mode":"minify"}: code

```
a{place-content:center end}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{justify-content:end;align-content:center}
```

## prints {"mode":"copy"}: code

```
a{justify-content:end;align-content:center}
```
