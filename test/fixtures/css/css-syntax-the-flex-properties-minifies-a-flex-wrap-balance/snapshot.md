## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="flex-wrap" name[2,11] value[12,19]
      value: Ident[12,19] value="balance"
```

## prints {"mode":"beautify"}: code

```
a {
  flex-wrap: balance;
}

```

## prints {"mode":"minify"}: code

```
a{flex-wrap:balance}
```

## prints {"mode":"copy"}: code

```
a{flex-wrap:balance}
```
