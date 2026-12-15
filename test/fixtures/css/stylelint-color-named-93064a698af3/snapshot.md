## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,16]integer comma[16,17] whitespace[17,18] function[18,23|18,22] number[23,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] number[27,28]integer right-parenthesis[28,29] comma[29,30] whitespace[30,31] number[31,32]integer comma[32,33] whitespace[33,34] number[34,35]integer right-parenthesis[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="color" name[4,9] value[11,36]
      value: Function[11,36] name="rgb" name[11,14]
        value[0]: Number[15,16] value=0 integer value[15,16]
        value[1]: Comma[16,17] value=","
        value[2]: Whitespace[17,18] value=" "
        value[3]: Function[18,29] name="calc" name[18,22]
          value[0]: Number[23,24] value=0 integer value[23,24]
          value[1]: Whitespace[24,25] value=" "
          value[2]: Delim[25,26] value="+"
          value[3]: Whitespace[26,27] value=" "
          value[4]: Number[27,28] value=0 integer value[27,28]
        value[4]: Comma[29,30] value=","
        value[5]: Whitespace[30,31] value=" "
        value[6]: Number[31,32] value=0 integer value[31,32]
        value[7]: Comma[32,33] value=","
        value[8]: Whitespace[33,34] value=" "
        value[9]: Number[34,35] value=0 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0, calc(0 + 0), 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0000}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(0, calc(0 + 0), 0, 0) }
```
