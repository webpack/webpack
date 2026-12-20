## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,14] comma[14,15] dimension[15,20|15,18|18,20]number comma[20,21] dimension[21,26|21,24|24,26]number right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="x" name[2,3] value[4,27]
      value: Function[4,27] name="round" name[4,9]
        value[0]: Ident[10,14] value="down"
        value[1]: Comma[14,15] value=","
        value[2]: Dimension[15,20] name="cm" value=4.5 name[18,20] value[15,18]
        value[3]: Comma[20,21] value=","
        value[4]: Dimension[21,26] name="cm" value=1.5 name[24,26] value[21,24]
```

## prints {"mode":"beautify"}: code

```
a {
  x: round(down, 4.5cm, 1.5cm);
}

```

## prints {"mode":"minify"}: code

```
a{x:round(down,4.5cm,1.5cm)}
```

## prints {"mode":"copy"}: code

```
a{x:round(down,4.5cm,1.5cm)}
```
