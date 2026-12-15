## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,20] whitespace[20,21] ident[21,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="place-items" name[2,13] value[14,27]
      value[0]: Ident[14,20] value="center"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Ident[21,27] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  place-items: center center;
}

```

## prints {"mode":"minify"}: code

```
a{place-items:center}
```

## prints {"mode":"copy"}: code

```
a{place-items:center center}
```
