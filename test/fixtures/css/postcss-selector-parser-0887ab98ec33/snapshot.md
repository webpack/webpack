## tokenizes: tokens

```
whitespace[0,2] colon[2,3] ident[3,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[2,19] block[8,19]
    prelude[0]: Colon[2,3] value=":"
    prelude[1]: Ident[3,8] value="after"
    declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
:after {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:after{color:red}
```

## prints {"mode":"copy"}: code

```
  :after{color:red}
```
