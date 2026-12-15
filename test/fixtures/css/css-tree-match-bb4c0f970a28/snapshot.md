## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,11|8,9|9,11]integer comma[11,12] whitespace[12,13] dimension[13,16|13,14|14,16]integer right-parenthesis[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,17] name="p" name[2,3] value[4,17]
      value: Function[4,17] name="min" name[4,7]
        value[0]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
        value[1]: Comma[11,12] value=","
        value[2]: Whitespace[12,13] value=" "
        value[3]: Dimension[13,16] name="px" value=2 integer name[14,16] value[13,14]
```

## prints {"mode":"beautify"}: code

```
a {
  p: min(1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{p:1px}
```

## prints {"mode":"copy"}: code

```
a{p:min(1px, 2px)}
```
