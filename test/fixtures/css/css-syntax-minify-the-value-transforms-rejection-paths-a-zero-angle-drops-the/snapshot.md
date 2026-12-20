## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] dimension[19,23|19,20|20,23]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="transform" name[2,11] value[12,24]
      value: Function[12,24] name="rotate" name[12,18]
        value: Dimension[19,23] name="deg" value=0 integer name[20,23] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: rotate(0deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:rotate(0)}
```

## prints {"mode":"copy"}: code

```
a{transform:rotate(0deg)}
```
