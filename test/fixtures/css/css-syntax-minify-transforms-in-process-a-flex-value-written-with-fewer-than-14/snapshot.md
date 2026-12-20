## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] ident[7,11] whitespace[11,12] dimension[12,16|12,14|14,16]integer right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="flex" name[2,6] value[7,16]
      value[0]: Ident[7,11] value="auto"
      value[1]: Whitespace[11,12] value=" "
      value[2]: Dimension[12,16] name="px" value=10 integer name[14,16] value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: auto 10px;
}

```

## prints {"mode":"minify"}: code

```
a{flex:auto 10px}
```

## prints {"mode":"copy"}: code

```
a{flex:auto 10px}
```
