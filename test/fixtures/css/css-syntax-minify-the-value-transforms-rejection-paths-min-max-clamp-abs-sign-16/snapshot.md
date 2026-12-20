## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,11|8,9|9,11]integer comma[11,12] dimension[12,15|12,13|13,15]integer comma[15,16] dimension[16,19|16,17|17,19]integer comma[19,20] dimension[20,23|20,21|21,23]integer comma[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="x" name[2,3] value[4,28]
      value: Function[4,28] name="max" name[4,7]
        value[0]: Dimension[8,11] name="px" value=1 integer name[9,11] value[8,9]
        value[1]: Comma[11,12] value=","
        value[2]: Dimension[12,15] name="px" value=2 integer name[13,15] value[12,13]
        value[3]: Comma[15,16] value=","
        value[4]: Dimension[16,19] name="px" value=3 integer name[17,19] value[16,17]
        value[5]: Comma[19,20] value=","
        value[6]: Dimension[20,23] name="px" value=4 integer name[21,23] value[20,21]
        value[7]: Comma[23,24] value=","
        value[8]: Dimension[24,27] name="px" value=5 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  x: max(1px, 2px, 3px, 4px, 5px);
}

```

## prints {"mode":"minify"}: code

```
a{x:5px}
```

## prints {"mode":"copy"}: code

```
a{x:max(1px,2px,3px,4px,5px)}
```
