## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,6|4,5|5,6]integer whitespace[6,7] dimension[7,10|7,8|8,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value[0]: Dimension[4,6] name="s" value=1 integer name[5,6] value[4,5]
      value[1]: Whitespace[6,7] value=" "
      value[2]: Dimension[7,10] name="px" value=2 integer name[8,10] value[7,8]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1s 2px;
}

```

## prints {"mode":"minify"}: code

```
a{p:1s 2px}
```

## prints {"mode":"copy"}: code

```
a{p:1s 2px}
```
