## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,19] semicolon[19,20] ident[20,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="align-self" name[2,12] value[13,19]
      value: Ident[13,19] value="center"
    declarations[1]: Declaration[20,36] name="justify-self" name[20,32] value[33,36]
      value: Ident[33,36] value="end"
```

## prints {"mode":"beautify"}: code

```
a {
  align-self: center;
  justify-self: end;
}

```

## prints {"mode":"minify"}: code

```
a{place-self:center end}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{align-self:center;justify-self:end}
```

## prints {"mode":"copy"}: code

```
a{align-self:center;justify-self:end}
```
