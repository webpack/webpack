## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] ident[21,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="-webkit-appearance" name[2,20] value[21,25]
      value: Ident[21,25] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-appearance: none;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-appearance:none}
```

## prints {"mode":"copy"}: code

```
a{-webkit-appearance:none}
```
