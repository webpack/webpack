## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,26|13,24|24,26]number right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="max-height" name[2,12] value[13,26]
      value: Dimension[13,26] name="em" value=89.99785714 name[24,26] value[13,24]
```

## prints {"mode":"beautify"}: code

```
a {
  max-height: 89.99785714em;
}

```

## prints {"mode":"minify"}: code

```
a{max-height:89.99785714em}
```

## prints {"mode":"copy"}: code

```
a{max-height:89.99785714em}
```
