## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] dimension[14,17|14,15|15,17]integer comma[17,18] dimension[18,21|18,19|19,21]integer comma[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="width" name[2,7] value[8,26]
      value: Function[8,26] name="clamp" name[8,13]
        value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
        value[1]: Comma[17,18] value=","
        value[2]: Dimension[18,21] name="px" value=5 integer name[19,21] value[18,19]
        value[3]: Comma[21,22] value=","
        value[4]: Dimension[22,25] name="px" value=3 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  width: clamp(1px, 5px, 3px);
}

```

## prints {"mode":"minify"}: code

```
a{width:3px}
```

## prints {"mode":"copy"}: code

```
a{width:clamp(1px,5px,3px)}
```
