## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer comma[17,18] percentage[18,20|18,19]integer comma[20,21] whitespace[21,22] percentage[22,24|22,23]integer whitespace[24,25] comma[25,26] percentage[26,30|26,29]integer right-parenthesis[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,31]
      value: Function[11,31] name="hsla" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Comma[17,18] value=","
        value[2]: Percentage[18,20] value=0 integer value[18,19]
        value[3]: Comma[20,21] value=","
        value[4]: Whitespace[21,22] value=" "
        value[5]: Percentage[22,24] value=0 integer value[22,23]
        value[6]: Whitespace[24,25] value="\n"
        value[7]: Comma[25,26] value=","
        value[8]: Percentage[26,30] value=100 integer value[26,29]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(0, 0%, 0%, 100%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a { color: hsla(0,0%, 0%
,100%) }
```
