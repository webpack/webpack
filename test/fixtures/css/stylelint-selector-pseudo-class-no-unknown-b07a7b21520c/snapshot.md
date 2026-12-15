## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] ident[6,9] right-parenthesis[9,10] colon[10,11] function[11,15|11,14] colon[15,16] function[16,20|16,19] colon[20,21] function[21,25|21,24] ident[25,28] right-parenthesis[28,29] right-parenthesis[29,30] right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[32,35]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,10] name="has" name[2,5]
      value: Ident[6,9] value="img"
    prelude[3]: Colon[10,11] value=":"
    prelude[4]: Function[11,31] name="not" name[11,14]
      value[0]: Colon[15,16] value=":"
      value[1]: Function[16,30] name="has" name[16,19]
        value[0]: Colon[20,21] value=":"
        value[1]: Function[21,29] name="not" name[21,24]
          value: Ident[25,28] value="img"
    prelude[5]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
p:has(img):not(:has(:not(img))) {
}

```

## prints {"mode":"copy"}: code

```
p:has(img):not(:has(:not(img))) { }
```
