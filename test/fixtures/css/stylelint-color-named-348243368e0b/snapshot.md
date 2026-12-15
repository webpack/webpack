## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,16]integer comma[16,17] percentage[17,19|17,18]integer comma[19,20] whitespace[20,21] percentage[21,23|21,22]integer whitespace[23,25] comma[25,26] number[26,27]integer right-parenthesis[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="color" name[4,9] value[11,28]
      value: Function[11,28] name="hwb" name[11,14]
        value[0]: Number[15,16] value=0 integer value[15,16]
        value[1]: Comma[16,17] value=","
        value[2]: Percentage[17,19] value=0 integer value[17,18]
        value[3]: Comma[19,20] value=","
        value[4]: Whitespace[20,21] value=" "
        value[5]: Percentage[21,23] value=0 integer value[21,22]
        value[6]: Whitespace[23,25] value="  "
        value[7]: Comma[25,26] value=","
        value[8]: Number[26,27] value=1 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hwb(0, 0%, 0%, 1);
}

```

## prints {"mode":"minify"}: code

```
a{color:hwb(0,0%,0%,1)}
```

## prints {"mode":"copy"}: code

```
a { color: hwb(0,0%, 0%  ,1) }
```
