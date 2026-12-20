## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,5] value[6,13]
      value: Ident[6,13] value="initial"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: initial;
}

```

## prints {"mode":"minify"}: code

```
a{--x:initial}
```

## prints {"mode":"copy"}: code

```
a{--x:initial}
```
