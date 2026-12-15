## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] dimension[4,7|4,5|5,7]integer whitespace[7,8] dimension[8,12|8,9|9,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,12] name="p" name[2,3] value[4,12]
      value[0]: Dimension[4,7] name="px" value=1 integer name[5,7] value[4,5]
      value[1]: Whitespace[7,8] value=" "
      value[2]: Dimension[8,12] name="deg" value=2 integer name[9,12] value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  p: 1px 2deg;
}

```

## prints {"mode":"minify"}: code

```
a{p:1px 2deg}
```

## prints {"mode":"copy"}: code

```
a{p:1px 2deg}
```
