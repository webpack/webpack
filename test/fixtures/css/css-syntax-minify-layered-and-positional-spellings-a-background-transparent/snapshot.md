## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="background" name[2,12] value[13,24]
      value: Ident[13,24] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  background: transparent;
}

```

## prints {"mode":"minify"}: code

```
a{background:none}
```

## prints {"mode":"copy"}: code

```
a{background:transparent}
```
