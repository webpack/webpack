## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,22|18,21] percentage[22,25|22,24]integer whitespace[25,26] number[26,29]integer whitespace[29,30] dimension[30,35|30,32|32,35]integer right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,36] name="color" name[12,17] value[18,36]
      value: Function[18,36] name="lch" name[18,21]
        value[0]: Percentage[22,25] value=50 integer value[22,24]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Number[26,29] value=130 integer value[26,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Dimension[30,35] name="deg" value=20 integer name[32,35] value[30,32]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: lch(50% 130 20deg);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:lch(50% 130 20deg)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:lch(50% 130 20deg)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:lch(50% 130 20deg)}
```
