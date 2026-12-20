## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,9] whitespace[9,10] dimension[10,13|10,11|11,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value[0]: Ident[4,9] value="large"
      value[1]: Whitespace[9,10] value=" "
      value[2]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
```

## prints {"mode":"beautify"}: code

```
a {
  p: large 1px;
}

```

## prints {"mode":"minify"}: code

```
a{p:large 1px}
```

## prints {"mode":"copy"}: code

```
a{p:large 1px}
```
