## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,9] colon[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[4,14]
    prelude: Ident[0,4] value="path"
    declarations: Declaration[5,13] name="fill" name[5,9] value[10,13]
      value: Ident[10,13] value="red"
```

## prints {"mode":"beautify"}: code

```
path {
  fill: red;
}

```

## prints {"mode":"minify"}: code

```
path{fill:red}
```

## prints {"mode":"copy"}: code

```
path{fill:red}
```
