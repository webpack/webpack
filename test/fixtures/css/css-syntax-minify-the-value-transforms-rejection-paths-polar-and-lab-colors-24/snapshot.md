## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,11]integer comma[11,12] percentage[12,15|12,14]integer comma[15,16] percentage[16,19|16,18]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="x" name[2,3] value[4,20]
      value: Function[4,20] name="hsl" name[4,7]
        value[0]: Number[8,11] value=134 integer value[8,11]
        value[1]: Comma[11,12] value=","
        value[2]: Percentage[12,15] value=50 integer value[12,14]
        value[3]: Comma[15,16] value=","
        value[4]: Percentage[16,19] value=50 integer value[16,18]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hsl(134, 50%, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{x:hsl(134,50%,50%)}
```

## prints {"mode":"copy"}: code

```
a{x:hsl(134,50%,50%)}
```
