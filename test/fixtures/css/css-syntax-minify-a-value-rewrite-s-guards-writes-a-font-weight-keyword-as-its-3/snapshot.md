## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] number[14,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="font-weight" name[2,13] value[14,17]
      value: Number[14,17] value=600 integer value[14,17]
```

## prints {"mode":"beautify"}: code

```
a {
  font-weight: 600;
}

```

## prints {"mode":"minify"}: code

```
a{font-weight:600}
```

## prints {"mode":"copy"}: code

```
a{font-weight:600}
```
