## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="grid-template" name[2,15] value[16,20]
      value: Ident[16,20] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template: none;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:none}
```

## prints {"mode":"copy"}: code

```
a{grid-template:none}
```
