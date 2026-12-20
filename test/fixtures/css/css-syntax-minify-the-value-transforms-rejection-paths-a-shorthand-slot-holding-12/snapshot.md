## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] dimension[9,12|9,10|10,12]integer whitespace[12,13] ident[13,17] whitespace[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="border" name[2,8] value[9,21]
      value[0]: Dimension[9,12] name="px" value=2 integer name[10,12] value[9,10]
      value[1]: Whitespace[12,13] value=" "
      value[2]: Ident[13,17] value="none"
      value[3]: Whitespace[17,18] value=" "
      value[4]: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  border: 2px none red;
}

```

## prints {"mode":"minify"}: code

```
a{border:2px red}
```

## prints {"mode":"copy"}: code

```
a{border:2px none red}
```
