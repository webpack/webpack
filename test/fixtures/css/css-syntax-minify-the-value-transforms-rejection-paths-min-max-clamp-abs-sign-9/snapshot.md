## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] dimension[10,13|10,11|11,13]integer comma[13,14] dimension[14,17|14,15|15,17]integer comma[17,18] dimension[18,21|18,19|19,21]integer comma[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="x" name[2,3] value[4,26]
      value: Function[4,26] name="clamp" name[4,9]
        value[0]: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
        value[1]: Comma[13,14] value=","
        value[2]: Dimension[14,17] name="px" value=2 integer name[15,17] value[14,15]
        value[3]: Comma[17,18] value=","
        value[4]: Dimension[18,21] name="px" value=3 integer name[19,21] value[18,19]
        value[5]: Comma[21,22] value=","
        value[6]: Dimension[22,25] name="px" value=4 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: clamp(1px, 2px, 3px, 4px);
}

```

## prints {"mode":"minify"}: code

```
a{x:clamp(1px,2px,3px,4px)}
```

## prints {"mode":"copy"}: code

```
a{x:clamp(1px,2px,3px,4px)}
```
