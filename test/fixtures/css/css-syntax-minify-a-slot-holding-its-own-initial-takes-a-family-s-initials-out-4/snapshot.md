## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer whitespace[16,17] ident[17,22] whitespace[22,23] ident[23,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="border-top" name[2,12] value[13,35]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Ident[17,22] value="solid"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Ident[23,35] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top: 1px solid currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{border-top:1px solid}
```

## prints {"mode":"copy"}: code

```
a{border-top:1px solid currentcolor}
```
