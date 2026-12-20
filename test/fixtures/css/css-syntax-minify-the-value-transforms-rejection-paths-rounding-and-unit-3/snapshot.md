## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,11|4,7|7,11]number right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="x" name[2,3] value[4,11]
      value: Dimension[4,11] name="turn" value=1.5 name[7,11] value[4,7]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1.5turn;
}

```

## prints {"mode":"minify"}: code

```
a{x:540deg}
```

## prints {"mode":"copy"}: code

```
a{x:1.5turn}
```
