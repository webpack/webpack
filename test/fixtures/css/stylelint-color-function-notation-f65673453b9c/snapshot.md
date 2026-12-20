## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,18]integer comma[18,19] whitespace[19,20] number[20,23]integer comma[23,24] whitespace[24,25] number[25,28]integer comma[28,29] whitespace[29,30] number[30,33]number right-parenthesis[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="color" name[4,9] value[11,34]
      value: Function[11,34] name="rgba" name[11,15]
        value[0]: Number[16,18] value=12 integer value[16,18]
        value[1]: Comma[18,19] value=","
        value[2]: Whitespace[19,20] value=" "
        value[3]: Number[20,23] value=122 integer value[20,23]
        value[4]: Comma[23,24] value=","
        value[5]: Whitespace[24,25] value=" "
        value[6]: Number[25,28] value=231 integer value[25,28]
        value[7]: Comma[28,29] value=","
        value[8]: Whitespace[29,30] value=" "
        value[9]: Number[30,33] value=0.2 value[30,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(12, 122, 231, 0.2);
}

```

## prints {"mode":"minify"}: code

```
a{color:#0c7ae733}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(12, 122, 231, 0.2) }
```
