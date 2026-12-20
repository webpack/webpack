## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] dimension[12,17|12,15|15,17]integer whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="margin" name[4,10] value[12,17]
      value: Dimension[12,17] name="px" value=100 integer name[15,17] value[12,15]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 100px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:100px}
```

## prints {"mode":"copy"}: code

```
a { margin: 100px }
```
