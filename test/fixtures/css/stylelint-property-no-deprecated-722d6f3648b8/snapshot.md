## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,8] colon[8,9] whitespace[9,10] function[10,15|10,14] number[15,16]integer comma[16,17] whitespace[17,18] number[18,19]integer comma[19,20] whitespace[20,21] number[21,22]integer comma[22,23] whitespace[23,24] number[24,25]integer right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="clip" name[4,8] value[10,26]
      value: Function[10,26] name="rect" name[10,14]
        value[0]: Number[15,16] value=0 integer value[15,16]
        value[1]: Comma[16,17] value=","
        value[2]: Whitespace[17,18] value=" "
        value[3]: Number[18,19] value=0 integer value[18,19]
        value[4]: Comma[19,20] value=","
        value[5]: Whitespace[20,21] value=" "
        value[6]: Number[21,22] value=0 integer value[21,22]
        value[7]: Comma[22,23] value=","
        value[8]: Whitespace[23,24] value=" "
        value[9]: Number[24,25] value=0 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  clip: rect(0, 0, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{clip:rect(0,0,0,0)}
```

## prints {"mode":"copy"}: code

```
a { clip: rect(0, 0, 0, 0); }
```
