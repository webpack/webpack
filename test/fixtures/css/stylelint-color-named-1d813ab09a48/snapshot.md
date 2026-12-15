## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer comma[17,18] number[18,19]integer comma[19,20] number[20,21]integer comma[21,22] number[22,25]number right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="color" name[4,9] value[11,26]
      value: Function[11,26] name="rgba" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Comma[17,18] value=","
        value[2]: Number[18,19] value=0 integer value[18,19]
        value[3]: Comma[19,20] value=","
        value[4]: Number[20,21] value=0 integer value[20,21]
        value[5]: Comma[21,22] value=","
        value[6]: Number[22,25] value=0.5 value[22,25]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(0, 0, 0, 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:#00000080}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(0,0,0,0.5); }
```
