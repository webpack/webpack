## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,18]integer comma[18,19] number[19,22]integer comma[22,23] number[23,25]integer comma[25,26] percentage[26,29|26,28]integer right-parenthesis[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="color" name[4,9] value[11,30]
      value: Function[11,30] name="rgba" name[11,15]
        value[0]: Number[16,18] value=51 integer value[16,18]
        value[1]: Comma[18,19] value=","
        value[2]: Number[19,22] value=170 integer value[19,22]
        value[3]: Comma[22,23] value=","
        value[4]: Number[23,25] value=51 integer value[23,25]
        value[5]: Comma[25,26] value=","
        value[6]: Percentage[26,29] value=20 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(51, 170, 51, 20%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#3a33}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(51,170,51,20%) }
```
