## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] number[15,16]integer semicolon[16,17] ident[17,36] colon[36,37] dimension[37,40|37,38|38,40]integer right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="border-width" name[2,14] value[15,16]
      value: Number[15,16] value=0 integer value[15,16]
    declarations[1]: Declaration[17,40] name="border-bottom-width" name[17,36] value[37,40]
      value: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  border-width: 0;
  border-bottom-width: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{border-width:0 0 1px}
```

## prints {"mode":"copy"}: code

```
a{border-width:0;border-bottom-width:1px}
```
