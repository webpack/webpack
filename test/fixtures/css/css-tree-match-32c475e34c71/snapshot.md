## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,14] comma[14,15] whitespace[15,16] dimension[16,19|16,17|17,19]integer comma[19,20] whitespace[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="p" name[2,3] value[4,25]
      value: Function[4,25] name="round" name[4,9]
        value[0]: Ident[10,14] value="down"
        value[1]: Comma[14,15] value=","
        value[2]: Whitespace[15,16] value=" "
        value[3]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
        value[4]: Comma[19,20] value=","
        value[5]: Whitespace[20,21] value=" "
        value[6]: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  p: round(down, 1px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{p:0}
```

## prints {"mode":"copy"}: code

```
a{p:round(down, 1px, 2px)}
```
