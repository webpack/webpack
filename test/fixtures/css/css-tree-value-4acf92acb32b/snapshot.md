## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,12]number comma[12,13] number[13,18]number comma[18,19] percentage[19,22|19,21]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="p" name[2,3] value[4,23]
      value: Function[4,23] name="rgb" name[4,7]
        value[0]: Number[8,12] value=10 value[8,12]
        value[1]: Comma[12,13] value=","
        value[2]: Number[13,18] value=0 value[13,18]
        value[3]: Comma[18,19] value=","
        value[4]: Percentage[19,22] value=10 integer value[19,21]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(10.0,00.00,10%);
}
```

## prints {"mode":"minify"}: code

```
a{p:rgb(10,0,10%)}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(10.0,00.00,10%)}
```
