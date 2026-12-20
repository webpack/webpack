## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="-my-property" name[2,14] value[15,20]
      value: Ident[15,20] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  -my-property: value;
}

```

## prints {"mode":"minify"}: code

```
a{-my-property:value}
```

## prints {"mode":"copy"}: code

```
a{-my-property:value}
```
