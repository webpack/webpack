## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] dimension[17,32|17,30|30,32]number right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="outline-offset" name[2,16] value[17,32]
      value: Dimension[17,32] name="em" value=-0.1052631579 name[30,32] value[17,30]
```

## prints {"mode":"beautify"}: code

```
a {
  outline-offset: -0.1052631579em;
}

```

## prints {"mode":"minify"}: code

```
a{outline-offset:-.10526316em}
```

## prints {"mode":"copy"}: code

```
a{outline-offset:-0.1052631579em}
```
