## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,16|8,14|14,16]number right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="width" name[2,7] value[8,16]
      value: Dimension[8,16] name="px" value=1.5e-7 name[14,16] value[8,14]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1.5e-7px;
}

```

## prints {"mode":"minify"}: code

```
a{width:15e-8px}
```

## prints {"mode":"copy"}: code

```
a{width:1.5e-7px}
```
