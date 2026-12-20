## tokenizes: tokens

```
ident[0,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude: Ident[0,14] value="asd0\n-asd"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
asd\30 \a -asd {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
asd0\a-asd{color:red}
```

## prints {"mode":"copy"}: code

```
asd\30 \a -asd{color:red}
```
