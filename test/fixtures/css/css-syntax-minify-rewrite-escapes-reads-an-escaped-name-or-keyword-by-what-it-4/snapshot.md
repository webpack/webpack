## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="color" name[2,7] value[8,22]
      value: Ident[8,22] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  color: transp\61 rent;
}

```

## prints {"mode":"minify"}: code

```
a{color:#0000}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{color:#0000}
```

## prints {"mode":"copy"}: code

```
a{color:transp\61 rent}
```
