## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,12|6,9|9,12]number right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="--x" name[2,5] value[6,12]
      value: Dimension[6,12] name="rem" value=0.5 name[9,12] value[6,9]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: 0.5rem;
}

```

## prints {"mode":"minify"}: code

```
a{--x:0.5rem}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:.5rem}
```

## prints {"mode":"copy"}: code

```
a{--x:0.5rem}
```
