## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] number[15,18]integer comma[18,19] whitespace[19,20] percentage[20,24|20,23]integer comma[24,25] whitespace[25,26] percentage[26,29|26,28]integer right-parenthesis[29,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="color" name[4,9] value[11,30]
      value: Function[11,30] name="hsl" name[11,14]
        value[0]: Number[15,18] value=208 integer value[15,18]
        value[1]: Comma[18,19] value=","
        value[2]: Whitespace[19,20] value=" "
        value[3]: Percentage[20,24] value=100 integer value[20,23]
        value[4]: Comma[24,25] value=","
        value[5]: Whitespace[25,26] value=" "
        value[6]: Percentage[26,29] value=97 integer value[26,28]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(208, 100%, 97%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#f0f8ff}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(208, 100%, 97%); }
```
