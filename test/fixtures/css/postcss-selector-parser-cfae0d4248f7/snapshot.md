## tokenizes: tokens

```
right-square-bracket[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: RightSquareBracket[0,1] value="]"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
```

## prints {"mode":"beautify"}: code

```
] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
]{color:red}
```

## prints {"mode":"copy"}: code

```
]{color:red}
```
