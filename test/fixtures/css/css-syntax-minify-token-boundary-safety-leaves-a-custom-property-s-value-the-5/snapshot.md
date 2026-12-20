## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] left-parenthesis[6,7] right-square-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[1,8]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,8] name="--x" name[2,5] value[6,8]
      value: SimpleBlock[6,8] value="("
        value: RightSquareBracket[7,8] value="]"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: (]);
}

```

## prints {"mode":"minify"}: code

```
a{--x:(]
```

## prints {"mode":"copy"}: code

```
a{--x:(]
```
