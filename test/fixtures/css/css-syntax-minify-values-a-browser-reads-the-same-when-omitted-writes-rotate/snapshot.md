## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,14|9,11|11,14]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="rotate" name[2,8] value[9,14]
      value: Dimension[9,14] name="deg" value=45 integer name[11,14] value[9,11]
```

## prints {"mode":"beautify"}: code

```
a {
  rotate: 45deg;
}

```

## prints {"mode":"minify"}: code

```
a{rotate:45deg}
```

## prints {"mode":"copy"}: code

```
a{rotate:45deg}
```
