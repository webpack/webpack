## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,15|13,14|14,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="transition" name[2,12] value[13,15]
      value: Dimension[13,15] name="s" value=0 integer name[14,15] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:0s}
```

## prints {"mode":"copy"}: code

```
a{transition:0s}
```
