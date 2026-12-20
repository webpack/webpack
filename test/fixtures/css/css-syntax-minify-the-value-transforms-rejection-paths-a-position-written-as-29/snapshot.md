## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="background-position" name[2,21] value[22,28]
      value: Ident[22,28] value="bottom"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: bottom;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:bottom}
```

## prints {"mode":"copy"}: code

```
a{background-position:bottom}
```
