## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] dimension[20,26|20,24|24,26]number right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="stroke-dashoffset" name[2,19] value[20,26]
      value: Dimension[20,26] name="px" value=-1.5 name[24,26] value[20,24]
```

## prints {"mode":"beautify"}: code

```
a {
  stroke-dashoffset: -1.5px;
}

```

## prints {"mode":"minify"}: code

```
a{stroke-dashoffset:-1.5}
```

## prints {"mode":"copy"}: code

```
a{stroke-dashoffset:-1.5px}
```
