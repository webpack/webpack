## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,28] whitespace[28,29] dimension[29,33|29,31|31,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="background-position" name[2,21] value[22,33]
      value[0]: Ident[22,28] value="center"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Dimension[29,33] name="px" value=10 integer name[31,33] value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: center 10px;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:center 10px}
```

## prints {"mode":"copy"}: code

```
a{background-position:center 10px}
```
