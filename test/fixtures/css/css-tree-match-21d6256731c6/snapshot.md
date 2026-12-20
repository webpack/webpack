## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] right-square-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="p" name[2,3] value[4,5]
      value: RightSquareBracket[4,5] value="]"
```

## prints {"mode":"beautify"}: code

```
a {
  p: ];
}

```

## prints {"mode":"minify"}: code

```
a{p:]}
```

## prints {"mode":"copy"}: code

```
a{p:]}
```
