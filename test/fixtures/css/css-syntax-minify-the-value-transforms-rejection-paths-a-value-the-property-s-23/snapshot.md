## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] ident[15,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="stop-opacity" name[2,14] value[15,22]
      value: Ident[15,22] value="initial"
```

## prints {"mode":"beautify"}: code

```
a {
  stop-opacity: initial;
}

```

## prints {"mode":"minify"}: code

```
a{stop-opacity:initial}
```

## prints {"mode":"copy"}: code

```
a{stop-opacity:initial}
```
