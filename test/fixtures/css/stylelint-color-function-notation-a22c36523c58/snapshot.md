## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,19]integer comma[19,20] whitespace[20,21] number[21,22]integer comma[22,23] whitespace[23,24] number[24,25]integer comma[25,26] whitespace[26,27] percentage[27,30|27,29]integer right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="RgBA" name[11,15]
        value[0]: Number[16,19] value=240 integer value[16,19]
        value[1]: Comma[19,20] value=","
        value[2]: Whitespace[20,21] value=" "
        value[3]: Number[21,22] value=0 integer value[21,22]
        value[4]: Comma[22,23] value=","
        value[5]: Whitespace[23,24] value=" "
        value[6]: Number[24,25] value=0 integer value[24,25]
        value[7]: Comma[25,26] value=","
        value[8]: Whitespace[26,27] value=" "
        value[9]: Percentage[27,30] value=50 integer value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(240, 0, 0, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#f0000080}
```

## prints {"mode":"copy"}: code

```
a { color: RgBA(240, 0, 0, 50%) }
```
