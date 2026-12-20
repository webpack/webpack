## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,18] colon[18,19] dimension[19,23|19,21|21,23]integer whitespace[23,24] ident[24,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="transform-origin" name[2,18] value[19,30]
      value[0]: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,30] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  transform-origin: 10px center;
}

```

## prints {"mode":"minify"}: code

```
a{transform-origin:10px}
```

## prints {"mode":"copy"}: code

```
a{transform-origin:10px center}
```
