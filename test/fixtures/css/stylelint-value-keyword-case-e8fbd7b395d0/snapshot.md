## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,16]integer comma[16,17] whitespace[17,18] number[18,21]integer comma[21,22] whitespace[22,23] number[23,24]integer right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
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
        value[2]: Whitespace[17,18] value=" "
        value[3]: Number[18,21] value=255 integer value[18,21]
        value[4]: Comma[21,22] value=","
        value[5]: Whitespace[22,23] value=" "
        value[6]: Number[23,24] value=0 integer value[23,24]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(0, 255, 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0f0}
```

## prints {"mode":"copy"}: code

```
a { color: rgb(0, 255, 0); }
```
