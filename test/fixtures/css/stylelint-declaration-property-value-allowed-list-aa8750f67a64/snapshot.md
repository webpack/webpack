## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,25|15,24] number[25,26]integer comma[26,27] whitespace[27,28] number[28,29]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="transform" name[4,13] value[15,30]
      value: Function[15,30] name="translate" name[15,24]
        value[0]: Number[25,26] value=1 integer value[25,26]
        value[1]: Comma[26,27] value=","
        value[2]: Whitespace[27,28] value=" "
        value[3]: Number[28,29] value=1 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(1,1)}
```

## prints {"mode":"copy"}: code

```
a { transform: translate(1, 1); }
```
