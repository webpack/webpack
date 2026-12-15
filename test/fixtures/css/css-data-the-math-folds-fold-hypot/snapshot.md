## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] dimension[14,17|14,15|15,17]integer comma[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="width" name[2,7] value[8,22]
      value: Function[8,22] name="hypot" name[8,13]
        value[0]: Dimension[14,17] name="px" value=3 integer name[15,17] value[14,15]
        value[1]: Comma[17,18] value=","
        value[2]: Dimension[18,21] name="px" value=4 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  width: hypot(3px, 4px);
}

```

## prints {"mode":"minify"}: code

```
a{width:5px}
```

## prints {"mode":"copy"}: code

```
a{width:hypot(3px,4px)}
```
