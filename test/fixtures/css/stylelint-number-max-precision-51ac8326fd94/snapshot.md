## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer comma[17,18] whitespace[18,19] function[19,23|19,22] number[23,26]number comma[26,27] whitespace[27,28] function[28,32|28,31] percentage[32,37|32,36]number comma[37,38] whitespace[38,39] function[39,45|39,44] dimension[45,52|45,50|50,52]number right-parenthesis[52,53] right-parenthesis[53,54] right-parenthesis[54,55] right-parenthesis[55,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[2,59]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,56] name="color" name[4,9] value[11,56]
      value: Function[11,56] name="zero" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Comma[17,18] value=","
        value[2]: Whitespace[18,19] value=" "
        value[3]: Function[19,55] name="one" name[19,22]
          value[0]: Number[23,26] value=1.1 value[23,26]
          value[1]: Comma[26,27] value=","
          value[2]: Whitespace[27,28] value=" "
          value[3]: Function[28,54] name="two" name[28,31]
            value[0]: Percentage[32,37] value=2.22 value[32,36]
            value[1]: Comma[37,38] value=","
            value[2]: Whitespace[38,39] value=" "
            value[3]: Function[39,53] name="three" name[39,44]
              value: Dimension[45,52] name="px" value=3.333 name[50,52] value[45,50]
```

## prints {"mode":"beautify"}: code

```
a {
  color: zero(0, one(1.1, two(2.22%, three(3.333px))));
}

```

## prints {"mode":"minify"}: code

```
a{color:zero(0,one(1.1,two(2.22%,three(3.333px))))}
```

## prints {"mode":"copy"}: code

```
a { color: zero(0, one(1.1, two(2.22%, three(3.333px)))); }
```
