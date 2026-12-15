## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,22|16,19|19,22]integer comma[22,23] whitespace[23,24] percentage[24,27|24,26]integer comma[27,28] whitespace[28,29] percentage[29,32|29,31]integer comma[32,33] whitespace[33,34] percentage[34,37|34,36]integer right-parenthesis[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="color" name[4,9] value[11,38]
      value: Function[11,38] name="hsla" name[11,15]
        value[0]: Dimension[16,22] name="deg" value=270 integer name[19,22] value[16,19]
        value[1]: Comma[22,23] value=","
        value[2]: Whitespace[23,24] value=" "
        value[3]: Percentage[24,27] value=60 integer value[24,26]
        value[4]: Comma[27,28] value=","
        value[5]: Whitespace[28,29] value=" "
        value[6]: Percentage[29,32] value=50 integer value[29,31]
        value[7]: Comma[32,33] value=","
        value[8]: Whitespace[33,34] value=" "
        value[9]: Percentage[34,37] value=15 integer value[34,36]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(270deg, 60%, 50%, 15%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(270deg,60%,50%,15%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsla(270deg, 60%, 50%, 15%) }
```
