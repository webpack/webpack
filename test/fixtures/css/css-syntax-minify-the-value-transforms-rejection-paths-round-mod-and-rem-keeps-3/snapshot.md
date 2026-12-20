## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] ident[10,14] comma[14,15] function[15,21|15,20] ident[21,25] comma[25,26] dimension[26,30|26,28|28,30]integer comma[30,31] dimension[31,34|31,32|32,34]integer right-parenthesis[34,35] comma[35,36] dimension[36,39|36,37|37,39]integer right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="x" name[2,3] value[4,40]
      value: Function[4,40] name="round" name[4,9]
        value[0]: Ident[10,14] value="down"
        value[1]: Comma[14,15] value=","
        value[2]: Function[15,35] name="round" name[15,20]
          value[0]: Ident[21,25] value="down"
          value[1]: Comma[25,26] value=","
          value[2]: Dimension[26,30] name="cm" value=10 integer name[28,30] value[26,28]
          value[3]: Comma[30,31] value=","
          value[4]: Dimension[31,34] name="cm" value=3 integer name[32,34] value[31,32]
        value[3]: Comma[35,36] value=","
        value[4]: Dimension[36,39] name="cm" value=1 integer name[37,39] value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  x: round(down, round(down, 10cm, 3cm), 1cm);
}

```

## prints {"mode":"minify"}: code

```
a{x:round(down,round(down,10cm,3cm),1cm)}
```

## prints {"mode":"copy"}: code

```
a{x:round(down,round(down,10cm,3cm),1cm)}
```
