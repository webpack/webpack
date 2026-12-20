## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] dimension[5,10|5,7|7,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value[0]: Ident[4,5] value="U"
      value[1]: Dimension[5,10] name="F00" value=0 integer name[7,10] value[5,7]
```

## prints {"mode":"beautify"}: code

```
a {
  p: U+0f00;
}

```

## prints {"mode":"minify"}: code

```
a{p:U 0f00}
```

## prints {"mode":"copy"}: code

```
a{p:U+0F00}
```
