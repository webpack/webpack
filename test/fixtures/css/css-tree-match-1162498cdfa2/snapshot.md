## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,12] comma[12,13] whitespace[13,14] dimension[14,17|14,15|15,17]integer comma[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="p" name[2,3] value[4,23]
      value: Function[4,23] name="round" name[4,9]
        value[0]: Ident[10,12] value="up"
        value[1]: Comma[12,13] value=","
        value[2]: Whitespace[13,14] value=" "
        value[3]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[4]: Comma[17,18] value=","
        value[5]: Whitespace[18,19] value=" "
        value[6]: Dimension[19,22] name="px" value=2 integer name[20,22] value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  p: round(up, 1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{p:2px}
```

## prints {"mode":"copy"}: code

```
a{p:round(up, 1px, 2px)}
```
