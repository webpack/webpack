## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,10]integer dimension[10,15|10,13|13,15]integer right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value[0]: Ident[4,5] value="U"
      value[1]: Number[5,10] value=25 integer value[5,10]
      value[2]: Dimension[10,15] name="FF" value=0 integer name[13,15] value[10,13]
```

## prints {"mode":"beautify"}: code

```
a {
  p: U+0025-00FF;
}

```

## prints {"mode":"minify"}: code

```
a{p:U 25 0ff}
```

## prints {"mode":"copy"}: code

```
a{p:U+0025-00FF}
```
