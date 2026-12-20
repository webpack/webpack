## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer comma[17,18] whitespace[18,19] number[19,20]integer comma[20,21] whitespace[21,22] number[22,23]integer comma[23,24] whitespace[24,25] percentage[25,28|25,27]integer right-parenthesis[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,29]
      value: Function[11,29] name="rgba" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Comma[17,18] value=","
        value[2]: Whitespace[18,19] value=" "
        value[3]: Number[19,20] value=0 integer value[19,20]
        value[4]: Comma[20,21] value=","
        value[5]: Whitespace[21,22] value=" "
        value[6]: Number[22,23] value=0 integer value[22,23]
        value[7]: Comma[23,24] value=","
        value[8]: Whitespace[24,25] value=" "
        value[9]: Percentage[25,28] value=50 integer value[25,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0, 0, 0, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(0, 0, 0, 50%) }
```
