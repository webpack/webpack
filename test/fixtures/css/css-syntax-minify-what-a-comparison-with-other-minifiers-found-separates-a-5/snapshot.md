## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,12]number whitespace[12,13] dimension[13,17|13,15|15,17]integer right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="margin" name[2,8] value[9,17]
      value[0]: Number[9,12] value=1000 value[9,12]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Dimension[13,17] name="px" value=-2 integer name[15,17] value[13,15]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 1e3 -2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:1e3 -2px}
```

## prints {"mode":"copy"}: code

```
a{margin:1e3 -2px}
```
