## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="outline-width" name[2,15] value[16,23]
      value: Ident[16,23] value="initial"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: initial;
}

```

## prints {"mode":"minify"}: code

```
a{outline-width:initial}
```

## prints {"mode":"copy"}: code

```
a{outline-width:initial}
```
