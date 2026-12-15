## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] dimension[10,13|10,11|11,13]integer comma[13,14] dimension[14,17|14,15|15,17]integer comma[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="hypot" name[4,9]
        value[0]: Dimension[10,13] name="px" value=6 integer name[11,13] value[10,11]
        value[1]: Comma[13,14] value=","
        value[2]: Dimension[14,17] name="px" value=8 integer name[15,17] value[14,15]
        value[3]: Comma[17,18] value=","
        value[4]: Dimension[18,21] name="px" value=0 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hypot(6px, 8px, 0px);
}

```

## prints {"mode":"minify"}: code

```
a{x:10px}
```

## prints {"mode":"copy"}: code

```
a{x:hypot(6px,8px,0px)}
```
