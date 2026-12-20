## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="DISPLAY" name[2,9] value[10,14]
      value: Ident[10,14] value="GRID"
```

## prints {"mode":"beautify"}: code

```
a {
  display: grid;
}

```

## prints {"mode":"minify"}: code

```
a{display:grid}
```

## prints {"mode":"copy"}: code

```
a{DISPLAY:GRID}
```
