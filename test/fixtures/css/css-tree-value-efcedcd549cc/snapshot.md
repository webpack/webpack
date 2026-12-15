## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,7]integer dimension[7,10|7,9|9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="p" name[2,3] value[4,10]
      value[0]: Ident[4,5] value="U"
      value[1]: Number[5,7] value=0 integer value[5,7]
      value[2]: Dimension[7,10] name="F" value=-7 integer name[9,10] value[7,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: U+0-7F;
}

```

## prints {"mode":"minify"}: code

```
a{p:U 0-7f}
```

## prints {"mode":"copy"}: code

```
a{p:U+0-7F}
```
