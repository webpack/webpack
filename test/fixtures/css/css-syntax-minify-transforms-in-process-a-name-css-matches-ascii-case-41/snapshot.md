## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="animation-name" name[2,16] value[17,21]
      value: Ident[17,21] value="Spin"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: Spin;
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:Spin}
```

## prints {"mode":"copy"}: code

```
a{animation-name:Spin}
```
