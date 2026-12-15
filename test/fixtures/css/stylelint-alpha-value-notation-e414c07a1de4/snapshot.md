## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,18]integer comma[18,19] whitespace[19,20] percentage[20,24|20,23]integer comma[24,25] whitespace[25,26] percentage[26,29|26,28]integer comma[29,30] whitespace[30,31] number[31,33]number right-parenthesis[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="color" name[4,9] value[11,34]
      value: Function[11,34] name="hsla" name[11,15]
        value[0]: Number[16,18] value=30 integer value[16,18]
        value[1]: Comma[18,19] value=","
        value[2]: Whitespace[19,20] value=" "
        value[3]: Percentage[20,24] value=100 integer value[20,23]
        value[4]: Comma[24,25] value=","
        value[5]: Whitespace[25,26] value=" "
        value[6]: Percentage[26,29] value=50 integer value[26,28]
        value[7]: Comma[29,30] value=","
        value[8]: Whitespace[30,31] value=" "
        value[9]: Number[31,33] value=0.6 value[31,33]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(30, 100%, 50%, 0.6);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(30,100%,50%,.6)}
```

## prints {"mode":"copy"}: code

```
a { color: hsla(30, 100%, 50%, .6) }
```
