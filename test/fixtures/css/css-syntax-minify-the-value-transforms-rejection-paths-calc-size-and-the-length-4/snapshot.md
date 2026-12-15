## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="transform" name[2,11] value[12,22]
      value: Function[12,22] name="scale" name[12,17]
        value: Dimension[18,21] name="px" value=0 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale(0px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale(0px)}
```

## prints {"mode":"copy"}: code

```
a{transform:scale(0px)}
```
