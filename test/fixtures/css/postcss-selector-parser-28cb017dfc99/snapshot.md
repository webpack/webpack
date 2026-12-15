## tokenizes: tokens

```
ident[0,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude: Ident[0,11] value="aaaaaaaaaaa"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
aaaaaaaaaaa {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
aaaaaaaaaaa{color:red}
```

## prints {"mode":"copy"}: code

```
aaaaaaaaaaa{color:red}
```
