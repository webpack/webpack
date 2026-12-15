## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] dimension[24,28|24,25|25,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="border-radius" name[2,15] value[16,28]
      value[0]: Dimension[16,19] name="em" value=0 integer name[17,19] value[16,17]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,23] name="px" value=1 integer name[21,23] value[20,21]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Dimension[24,28] name="rem" value=0 integer name[25,28] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 0em 1px 0rem;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:0 1px}
```

## prints {"mode":"copy"}: code

```
a{border-radius:0em 1px 0rem}
```
