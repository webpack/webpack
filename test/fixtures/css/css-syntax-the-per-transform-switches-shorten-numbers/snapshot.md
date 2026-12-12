## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,14|8,12|12,14]number right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="width" name[2,7] value[8,14]
      value: Dimension[8,14] name="px" value=0.5 name[12,14] value[8,12]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 0.50px;
}
```

## prints {"mode":"minify"}: code

```
a{width:.5px}
```

## prints {"mode":"minify","transforms":{"shortenNumbers":false}}: code

```
a{width:0.50px}
```

## prints {"mode":"copy"}: code

```
a{width:0.50px}
```
