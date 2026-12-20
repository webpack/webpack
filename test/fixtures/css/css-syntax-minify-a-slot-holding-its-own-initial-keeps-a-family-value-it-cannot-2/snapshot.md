## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] dimension[13,16|13,14|14,16]integer comma[16,17] whitespace[17,18] ident[18,23] whitespace[23,24] ident[24,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="border-top" name[2,12] value[13,36]
      value[0]: Dimension[13,16] name="px" value=1 integer name[14,16] value[13,14]
      value[1]: Comma[16,17] value=","
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,23] value="solid"
      value[4]: Whitespace[23,24] value=" "
      value[5]: Ident[24,36] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  border-top:
    1px,
    solid currentcolor;
}

```

## prints {"mode":"minify"}: code

```
a{border-top:1px,solid currentcolor}
```

## prints {"mode":"copy"}: code

```
a{border-top:1px, solid currentcolor}
```
