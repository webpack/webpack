## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,14] colon[14,15] ident[15,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,19] name="user-select" name[3,14] value[15,19]
      value: Ident[15,19] value="none"
```

## prints {"mode":"beautify"}: code

```
.a {
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
.a{user-select:none}
```

## prints {"mode":"copy"}: code

```
.a{user-select:none}
```
