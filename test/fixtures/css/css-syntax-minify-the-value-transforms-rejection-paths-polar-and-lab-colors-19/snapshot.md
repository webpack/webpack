## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] dimension[8,14|8,10|10,14]number comma[14,15] percentage[15,19|15,18]integer comma[19,20] percentage[20,23|20,22]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="x" name[2,3] value[4,24]
      value: Function[4,24] name="hsl" name[4,7]
        value[0]: Dimension[8,14] name="turn" value=0.5 name[10,14] value[8,10]
        value[1]: Comma[14,15] value=","
        value[2]: Percentage[15,19] value=100 integer value[15,18]
        value[3]: Comma[19,20] value=","
        value[4]: Percentage[20,23] value=50 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hsl(0.5turn, 100%, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{x:hsl(.5turn,100%,50%)}
```

## prints {"mode":"copy"}: code

```
a{x:hsl(.5turn,100%,50%)}
```
