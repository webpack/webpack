## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,15|8,13|13,15]number right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="width" name[2,7] value[8,15]
      value: Dimension[8,15] name="px" value=null name[13,15] value[8,13]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1e999px;
}

```

## prints {"mode":"minify"}: code

```
a{width:1e999px}
```

## prints {"mode":"copy"}: code

```
a{width:1e999px}
```
