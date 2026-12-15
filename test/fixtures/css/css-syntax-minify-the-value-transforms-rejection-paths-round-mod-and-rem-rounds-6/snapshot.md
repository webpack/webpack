## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,14] comma[14,15] dimension[15,21|15,19|19,21]number comma[21,22] dimension[22,25|22,23|23,25]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="x" name[2,3] value[4,26]
      value: Function[4,26] name="round" name[4,9]
        value[0]: Ident[10,14] value="down"
        value[1]: Comma[14,15] value=","
        value[2]: Dimension[15,21] name="px" value=-4.5 name[19,21] value[15,19]
        value[3]: Comma[21,22] value=","
        value[4]: Dimension[22,25] name="px" value=2 integer name[23,25] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  x: round(down, -4.5px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(-6px)}
```

## prints {"mode":"copy"}: code

```
a{x:round(down,-4.5px,2px)}
```
