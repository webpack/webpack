## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="first-line"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
::first-line {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:first-line{color:red}
```

## prints {"mode":"copy"}: code

```
::first-line{color:red}
```
