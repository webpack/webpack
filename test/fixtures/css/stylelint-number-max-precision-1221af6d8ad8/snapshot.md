## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer comma[17,18] whitespace[18,19] function[19,23|19,22] number[23,26]number comma[26,27] whitespace[27,28] function[28,32|28,31] number[32,36]number comma[36,37] whitespace[37,38] function[38,44|38,43] number[44,49]number comma[49,50] whitespace[50,51] function[51,56|51,55] function[56,61|56,60] number[61,64]number right-parenthesis[64,65] right-parenthesis[65,66] right-parenthesis[66,67] right-parenthesis[67,68] right-parenthesis[68,69] right-parenthesis[69,70] semicolon[70,71] whitespace[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[2,73]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,70] name="color" name[4,9] value[11,70]
      value: Function[11,70] name="zero" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Comma[17,18] value=","
        value[2]: Whitespace[18,19] value=" "
        value[3]: Function[19,69] name="one" name[19,22]
          value[0]: Number[23,26] value=1.1 value[23,26]
          value[1]: Comma[26,27] value=","
          value[2]: Whitespace[27,28] value=" "
          value[3]: Function[28,68] name="two" name[28,31]
            value[0]: Number[32,36] value=2.22 value[32,36]
            value[1]: Comma[36,37] value=","
            value[2]: Whitespace[37,38] value=" "
            value[3]: Function[38,67] name="ThReE" name[38,43]
              value[0]: Number[44,49] value=3.333 value[44,49]
              value[1]: Comma[49,50] value=","
              value[2]: Whitespace[50,51] value=" "
              value[3]: Function[51,66] name="zero" name[51,55]
                value: Function[56,65] name="calc" name[56,60]
                  value: Number[61,64] value=0.1 value[61,64]
```

## prints {"mode":"beautify"}: code

```
a {
  color: zero(0, one(1.1, two(2.22, three(3.333, zero(calc(0.1))))));
}

```

## prints {"mode":"minify"}: code

```
a{color:zero(0,one(1.1,two(2.22,three(3.333,zero(calc(.1))))))}
```

## prints {"mode":"copy"}: code

```
a { color: zero(0, one(1.1, two(2.22, ThReE(3.333, zero(calc(0.1)))))); }
```
