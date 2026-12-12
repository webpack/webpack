## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer whitespace[17,18] comma[18,19] whitespace[19,20] number[20,21]integer whitespace[21,22] comma[22,23] whitespace[23,24] number[24,25]integer whitespace[25,26] comma[26,27] whitespace[27,28] percentage[28,31|28,30]integer right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="rgba" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Comma[18,19] value=","
        value[3]: Whitespace[19,20] value=" "
        value[4]: Number[20,21] value=0 integer value[20,21]
        value[5]: Whitespace[21,22] value=" "
        value[6]: Comma[22,23] value=","
        value[7]: Whitespace[23,24] value=" "
        value[8]: Number[24,25] value=0 integer value[24,25]
        value[9]: Whitespace[25,26] value=" "
        value[10]: Comma[26,27] value=","
        value[11]: Whitespace[27,28] value=" "
        value[12]: Percentage[28,31] value=50 integer value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0 , 0 , 0 , 50%);
}
```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(0 , 0 , 0 , 50%) }
```
