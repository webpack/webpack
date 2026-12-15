## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] dimension[12,15|12,13|13,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="translate" name[2,11] value[12,15]
      value: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  translate: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{translate:1px}
```

## prints {"mode":"copy"}: code

```
a{translate:1px}
```
