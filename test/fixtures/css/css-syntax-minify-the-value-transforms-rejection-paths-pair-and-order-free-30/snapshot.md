## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,20] semicolon[20,21] ident[21,34] colon[34,35] ident[35,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="align-items" name[2,13] value[14,20]
      value: Ident[14,20] value="center"
    declarations[1]: Declaration[21,41] name="justify-items" name[21,34] value[35,41]
      value: Ident[35,41] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  align-items: center;
  justify-items: center;
}

```

## prints {"mode":"minify"}: code

```
a{place-items:center}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{align-items:center;justify-items:center}
```

## prints {"mode":"copy"}: code

```
a{align-items:center;justify-items:center}
```
