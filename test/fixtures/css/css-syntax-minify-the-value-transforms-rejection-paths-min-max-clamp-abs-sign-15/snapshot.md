## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,11|8,9|9,11]integer comma[11,12] dimension[12,15|12,13|13,15]integer comma[15,16] dimension[16,19|16,17|17,19]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="x" name[2,3] value[4,20]
      value: Function[4,20] name="min" name[4,7]
        value[0]: Dimension[8,11] name="px" value=3 integer name[9,11] value[8,9]
        value[1]: Comma[11,12] value=","
        value[2]: Dimension[12,15] name="px" value=2 integer name[13,15] value[12,13]
        value[3]: Comma[15,16] value=","
        value[4]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  x: min(3px, 2px, 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:1px}
```

## prints {"mode":"copy"}: code

```
a{x:min(3px,2px,1px)}
```
