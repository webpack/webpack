## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] dimension[12,16|12,14|14,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="width" name[2,7] value[8,17]
      value: Function[8,17] name="abs" name[8,11]
        value: Dimension[12,16] name="px" value=-5 integer name[14,16] value[12,14]
```

## prints {"mode":"beautify"}: code

```
a {
  width: abs(-5px);
}

```

## prints {"mode":"minify"}: code

```
a{width:5px}
```

## prints {"mode":"copy"}: code

```
a{width:abs(-5px)}
```
