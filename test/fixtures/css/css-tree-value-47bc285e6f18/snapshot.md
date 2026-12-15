## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] number[8,11]integer comma[11,12] whitespace[12,13] percentage[13,17|13,16]integer comma[17,18] whitespace[18,19] percentage[19,23|19,22]integer right-parenthesis[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,24] name="p" name[2,3] value[4,24]
      value: Function[4,24] name="rgb" name[4,7]
        value[0]: Number[8,11] value=-10 integer value[8,11]
        value[1]: Comma[11,12] value=","
        value[2]: Whitespace[12,13] value=" "
        value[3]: Percentage[13,17] value=-20 integer value[13,16]
        value[4]: Comma[17,18] value=","
        value[5]: Whitespace[18,19] value=" "
        value[6]: Percentage[19,23] value=89 integer value[19,22]
```

## prints {"mode":"beautify"}: code

```
a {
  p: rgb(-10, -20%, +89%);
}

```

## prints {"mode":"minify"}: code

```
a{p:rgb(-10,-20%,89%)}
```

## prints {"mode":"copy"}: code

```
a{p:rgb(-10, -20%, +89%)}
```
