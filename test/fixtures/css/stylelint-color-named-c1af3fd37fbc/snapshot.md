## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,16]integer comma[16,17] number[17,18]integer comma[18,19] number[19,20]integer comma[20,21] percentage[21,24|21,23]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="color" name[4,9] value[11,25]
      value: Function[11,25] name="rgb" name[11,14]
        value[0]: Number[15,16] value=0 integer value[15,16]
        value[1]: Comma[16,17] value=","
        value[2]: Number[17,18] value=0 integer value[17,18]
        value[3]: Comma[18,19] value=","
        value[4]: Number[19,20] value=0 integer value[19,20]
        value[5]: Comma[20,21] value=","
        value[6]: Percentage[21,24] value=50 integer value[21,23]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0, 0, 0, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(0,0,0,50%); }
```
