## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,14] comma[14,15] function[15,19|15,18] dimension[19,24|19,22|22,24]number comma[24,25] dimension[25,28|25,26|26,28]integer right-parenthesis[28,29] comma[29,30] dimension[30,35|30,33|33,35]number right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="x" name[2,3] value[4,36]
      value: Function[4,36] name="round" name[4,9]
        value[0]: Ident[10,14] value="down"
        value[1]: Comma[14,15] value=","
        value[2]: Function[15,29] name="min" name[15,18]
          value[0]: Dimension[19,24] name="cm" value=4.5 name[22,24] value[19,22]
          value[1]: Comma[24,25] value=","
          value[2]: Dimension[25,28] name="cm" value=9 integer name[26,28] value[25,26]
        value[3]: Comma[29,30] value=","
        value[4]: Dimension[30,35] name="cm" value=1.5 name[33,35] value[30,33]
```

## prints {"mode":"beautify"}: code

```
a {
  x: round(down, min(4.5cm, 9cm), 1.5cm);
}

```

## prints {"mode":"minify"}: code

```
a{x:round(down,min(4.5cm,9cm),1.5cm)}
```

## prints {"mode":"copy"}: code

```
a{x:round(down,min(4.5cm,9cm),1.5cm)}
```
