## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,17] comma[17,18] dimension[18,24|18,22|22,24]number comma[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="x" name[2,3] value[4,29]
      value: Function[4,29] name="round" name[4,9]
        value[0]: Ident[10,17] value="to-zero"
        value[1]: Comma[17,18] value=","
        value[2]: Dimension[18,24] name="px" value=-5.5 name[22,24] value[18,22]
        value[3]: Comma[24,25] value=","
        value[4]: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  x: round(to-zero, -5.5px, 2px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(-4px)}
```

## prints {"mode":"copy"}: code

```
a{x:round(to-zero,-5.5px,2px)}
```
