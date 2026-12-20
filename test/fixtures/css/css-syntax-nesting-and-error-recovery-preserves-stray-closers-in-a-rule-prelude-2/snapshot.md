## tokenizes: tokens

```
at-keyword[0,2|1,2] right-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: AtRule[0,6] name="x" name[1,2] block[4,6]
    prelude[0]: RightCurlyBracket[2,3] value="}"
    prelude[1]: Ident[3,4] value="y"
```

## prints {"mode":"beautify"}: code

```
@x }y {
}

```

## prints {"mode":"minify"}: code

```
@x}y{}
```

## prints {"mode":"copy"}: code

```
@x}y{}
```
