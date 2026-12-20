## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,15|4,13|13,15]number right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="x" name[2,3] value[4,15]
      value: Dimension[4,15] name="px" value=1.0000001 name[13,15] value[4,13]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1.0000001px;
}

```

## prints {"mode":"minify"}: code

```
a{x:1.0000001px}
```

## prints {"mode":"copy"}: code

```
a{x:1.0000001px}
```
