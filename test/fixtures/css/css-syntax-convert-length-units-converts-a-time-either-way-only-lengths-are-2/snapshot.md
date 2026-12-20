## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] dimension[22,27|22,26|26,27]number right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transition-duration" name[2,21] value[22,27]
      value: Dimension[22,27] name="s" value=0.005 name[26,27] value[22,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-duration: 0.005s;
}

```

## prints {"mode":"minify"}: code

```
a{transition-duration:5ms}
```

## prints {"mode":"copy"}: code

```
a{transition-duration:.005s}
```
