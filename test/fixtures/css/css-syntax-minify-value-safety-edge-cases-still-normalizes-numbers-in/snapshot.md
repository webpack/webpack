## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,16|9,14|14,16]number right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="margin" name[2,8] value[9,16]
      value: Dimension[9,16] name="px" value=1.5 name[14,16] value[9,14]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: +1.50px;
}
```

## prints {"mode":"minify"}: code

```
a{margin:1.5px}
```

## prints {"mode":"copy"}: code

```
a{margin:+1.50px}
```
