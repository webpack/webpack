## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] number[20,24]number right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="stroke-dashoffset" name[2,19] value[20,24]
      value: Number[20,24] value=-1.5 value[20,24]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-dashoffset: -1.5;
}

```

## prints {"mode":"minify"}: code

```
a{stroke-dashoffset:-1.5}
```

## prints {"mode":"copy"}: code

```
a{stroke-dashoffset:-1.5}
```
