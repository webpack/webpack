## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,9]integer comma[9,10] percentage[10,14|10,13]integer comma[14,15] percentage[15,18|15,17]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="x" name[2,3] value[4,19]
      value: Function[4,19] name="hsl" name[4,7]
        value[0]: Number[8,9] value=0 integer value[8,9]
        value[1]: Comma[9,10] value=","
        value[2]: Percentage[10,14] value=150 integer value[10,13]
        value[3]: Comma[14,15] value=","
        value[4]: Percentage[15,18] value=50 integer value[15,17]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hsl(0, 150%, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{x:hsl(0,150%,50%)}
```

## prints {"mode":"copy"}: code

```
a{x:hsl(0,150%,50%)}
```
