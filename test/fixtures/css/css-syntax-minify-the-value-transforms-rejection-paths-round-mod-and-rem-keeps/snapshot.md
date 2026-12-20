## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,14] comma[14,15] function[15,20|15,19] dimension[20,25|20,23|23,25]number right-parenthesis[25,26] comma[26,27] function[27,32|27,31] dimension[32,37|32,35|35,37]number right-parenthesis[37,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="x" name[2,3] value[4,39]
      value: Function[4,39] name="round" name[4,9]
        value[0]: Ident[10,14] value="down"
        value[1]: Comma[14,15] value=","
        value[2]: Function[15,26] name="calc" name[15,19]
          value: Dimension[20,25] name="cm" value=4.5 name[23,25] value[20,23]
        value[3]: Comma[26,27] value=","
        value[4]: Function[27,38] name="calc" name[27,31]
          value: Dimension[32,37] name="cm" value=1.5 name[35,37] value[32,35]
```

## prints {"mode":"beautify"}: code

```
a {
  x: round(down, calc(4.5cm), calc(1.5cm));
}

```

## prints {"mode":"minify"}: code

```
a{x:round(down,(4.5cm),(1.5cm))}
```

## prints {"mode":"copy"}: code

```
a{x:round(down,calc(4.5cm),calc(1.5cm))}
```
