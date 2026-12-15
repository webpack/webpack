## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[2,14]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,13] name="color" name[3,8] value[9,13]
      value: Ident[9,13] value="blue"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.a{color:blue}
```

## prints {"mode":"copy"}: code

```
.a{color:blue}
```
