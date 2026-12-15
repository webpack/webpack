## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,23] colon[23,24] dimension[24,27|24,25|25,27]integer comment[27,32|29,30|27,29]/* dimension[32,35|32,33|33,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="grid-template-columns" name[2,23] value[24,35]
      value[0]: Dimension[24,27] name="fr" value=1 integer name[25,27] value[24,25]
      value[1]: Dimension[32,35] name="fr" value=1 integer name[33,35] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: 1fr/*c*/1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:1fr 1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-columns:1fr/*c*/1fr}
```
