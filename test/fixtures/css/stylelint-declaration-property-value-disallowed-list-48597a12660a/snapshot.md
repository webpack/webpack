## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,23|15,22] number[23,24]integer comma[24,25] whitespace[25,26] number[26,27]integer comma[27,28] whitespace[28,29] number[29,30]integer right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="transform" name[4,13] value[15,31]
      value: Function[15,31] name="scale3d" name[15,22]
        value[0]: Number[23,24] value=1 integer value[23,24]
        value[1]: Comma[24,25] value=","
        value[2]: Whitespace[25,26] value=" "
        value[3]: Number[26,27] value=2 integer value[26,27]
        value[4]: Comma[27,28] value=","
        value[5]: Whitespace[28,29] value=" "
        value[6]: Number[29,30] value=3 integer value[29,30]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: scale3d(1, 2, 3);
}

```

## prints {"mode":"minify"}: code

```
a{transform:scale3d(1,2,3)}
```

## prints {"mode":"copy"}: code

```
a { transform: scale3d(1, 2, 3) }
```
