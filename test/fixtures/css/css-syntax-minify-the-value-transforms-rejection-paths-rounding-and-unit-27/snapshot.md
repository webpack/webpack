## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,13|4,11|11,13]number right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="x" name[2,3] value[4,13]
      value: Dimension[4,13] name="ms" value=416.667 name[11,13] value[4,11]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 416.667ms;
}

```

## prints {"mode":"minify"}: code

```
a{x:.416667s}
```

## prints {"mode":"copy"}: code

```
a{x:416.667ms}
```
