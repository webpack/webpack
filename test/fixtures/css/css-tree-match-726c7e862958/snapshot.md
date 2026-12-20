## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] ident[15,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="p" name[2,3] value[4,20]
      value[0]: Ident[4,10] value="normal"
      value[1]: Whitespace[10,11] value=" "
      value[2]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,20] value="small"
```

## prints {"mode":"beautify"}: code

```
a {
  p: normal 1px small;
}

```

## prints {"mode":"minify"}: code

```
a{p:normal 1px small}
```

## prints {"mode":"copy"}: code

```
a{p:normal 1px small}
```
