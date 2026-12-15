## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,14] comma[14,15] dimension[15,20|15,18|18,20]number comma[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="x" name[2,3] value[4,25]
      value: Function[4,25] name="round" name[4,9]
        value[0]: Ident[10,14] value="down"
        value[1]: Comma[14,15] value=","
        value[2]: Dimension[15,20] name="px" value=5.5 name[18,20] value[15,18]
        value[3]: Comma[20,21] value=","
        value[4]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  x: round(down, 5.5px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{x:4px}
```

## prints {"mode":"copy"}: code

```
a{x:round(down,5.5px,2px)}
```
