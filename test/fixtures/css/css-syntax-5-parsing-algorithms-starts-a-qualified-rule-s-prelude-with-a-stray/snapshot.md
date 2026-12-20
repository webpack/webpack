## tokenizes: tokens

```
right-curly-bracket[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] number[5,6]integer right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[2,7]
    prelude[0]: RightCurlyBracket[0,1] value="}"
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Number[5,6] value=1 integer value[5,6]
```

## parses: errors

```
warning[0,1]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
}a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
}a{x:1}
```

## prints {"mode":"copy"}: code

```
}a{x:1}
```
