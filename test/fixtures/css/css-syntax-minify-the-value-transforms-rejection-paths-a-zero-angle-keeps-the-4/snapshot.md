## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] dimension[19,24|19,21|21,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="transform" name[2,11] value[12,25]
      value: Function[12,25] name="rotate" name[12,18]
        value: Dimension[19,24] name="deg" value=90 integer name[21,24] value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(90deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(90deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotate(90deg)}
```
