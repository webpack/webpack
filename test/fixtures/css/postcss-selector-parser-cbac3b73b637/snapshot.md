## tokenizes: tokens

```
ident[0,2] colon[2,3] ident[3,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[8,19]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Ident[3,8] value="after"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:after {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:after{color:red}
```

## prints {"mode":"copy"}: code

```
h1:after{color:red}
```
