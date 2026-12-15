## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,19]integer comma[19,20] whitespace[20,21] percentage[21,24|21,23]integer comma[24,25] whitespace[25,26] percentage[26,29|26,28]integer comma[29,30] whitespace[30,31] percentage[31,34|31,33]integer right-parenthesis[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="color" name[4,9] value[11,35]
      value: Function[11,35] name="hsla" name[11,15]
        value[0]: Number[16,19] value=270 integer value[16,19]
        value[1]: Comma[19,20] value=","
        value[2]: Whitespace[20,21] value=" "
        value[3]: Percentage[21,24] value=60 integer value[21,23]
        value[4]: Comma[24,25] value=","
        value[5]: Whitespace[25,26] value=" "
        value[6]: Percentage[26,29] value=50 integer value[26,28]
        value[7]: Comma[29,30] value=","
        value[8]: Whitespace[30,31] value=" "
        value[9]: Percentage[31,34] value=15 integer value[31,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(270, 60%, 50%, 15%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(270,60%,50%,15%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsla(270, 60%, 50%, 15%) }
```
