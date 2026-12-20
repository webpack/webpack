## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="background" name[2,12] value[13,17]
      value: Ident[13,17] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  background: none;
}

```

## prints {"mode":"minify"}: code

```
a{background:none}
```

## prints {"mode":"copy"}: code

```
a{background:none}
```
