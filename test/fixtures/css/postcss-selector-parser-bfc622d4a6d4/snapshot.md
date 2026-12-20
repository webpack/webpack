## tokenizes: tokens

```
ident[0,1] colon[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[2,13]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
```

## prints {"mode":"beautify"}: code

```
a: {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:{color:red}
```

## prints {"mode":"copy"}: code

```
a:{color:red}
```
