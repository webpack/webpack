## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,7|4,5|5,7]integer whitespace[7,8] ident[8,14] whitespace[14,15] ident[15,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="p" name[2,3] value[4,20]
      value[0]: Dimension[4,7] name="px" value=1 integer name[5,7] value[4,5]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Ident[8,14] value="normal"
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,20] value="small"
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1px normal small;
}

```

## prints {"mode":"minify"}: code

```
a{p:1px normal small}
```

## prints {"mode":"copy"}: code

```
a{p:1px normal small}
```
