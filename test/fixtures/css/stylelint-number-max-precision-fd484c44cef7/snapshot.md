## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] dimension[17,24|17,22|22,24]number right-parenthesis[24,25] whitespace[25,26] function[26,43|26,42] percentage[43,49|43,48]number right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="color" name[4,9] value[11,50]
      value[0]: Function[11,25] name="ThReE" name[11,16]
        value: Dimension[17,24] name="px" value=3.333 name[22,24] value[17,22]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Function[26,50] name="three-percentage" name[26,42]
        value: Percentage[43,49] value=3.333 value[43,48]
```

## prints {"mode":"beautify"}: code

```
a {
  color: three(3.333px) three-percentage(3.333%);
}

```

## prints {"mode":"minify"}: code

```
a{color:three(3.333px)three-percentage(3.333%)}
```

## prints {"mode":"copy"}: code

```
a { color: ThReE(3.333px) three-percentage(3.333%); }
```
