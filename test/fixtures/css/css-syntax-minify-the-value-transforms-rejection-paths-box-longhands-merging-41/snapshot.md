## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,21] whitespace[21,22] dimension[22,25|22,24|24,25]number whitespace[25,26] ident[26,32] semicolon[32,33] ident[33,42] colon[42,43] ident[43,44] whitespace[44,45] dimension[45,48|45,47|47,48]number whitespace[48,49] ident[49,55] semicolon[55,56] ident[56,89] colon[89,90] ident[90,98] semicolon[98,99] ident[99,124] colon[124,125] ident[125,133] right-curly-bracket[133,134] end=134
```

## parses: tree

```
Stylesheet[0,134]
  rules: QualifiedRule[0,134] block[1,134]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="-webkit-animation" name[2,19] value[20,32]
      value[0]: Ident[20,21] value="x"
      value[1]: Whitespace[21,22] value=" "
      value[2]: Dimension[22,25] name="s" value=0.6 name[24,25] value[22,24]
      value[3]: Whitespace[25,26] value=" "
      value[4]: Ident[26,32] value="linear"
    declarations[1]: Declaration[33,55] name="animation" name[33,42] value[43,55]
      value[0]: Ident[43,44] value="x"
      value[1]: Whitespace[44,45] value=" "
      value[2]: Dimension[45,48] name="s" value=0.6 name[47,48] value[45,47]
      value[3]: Whitespace[48,49] value=" "
      value[4]: Ident[49,55] value="linear"
    declarations[2]: Declaration[56,98] name="-webkit-animation-iteration-count" name[56,89] value[90,98]
      value: Ident[90,98] value="infinite"
    declarations[3]: Declaration[99,133] name="animation-iteration-count" name[99,124] value[125,133]
      value: Ident[125,133] value="infinite"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-animation: x 0.6s linear;
  animation: x 0.6s linear;
  -webkit-animation-iteration-count: infinite;
  animation-iteration-count: infinite;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-animation:x.6s linear;animation:x.6s linear;-webkit-animation-iteration-count:infinite;animation-iteration-count:infinite}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120","firefox 120","safari 17"]}}: code

```
a{animation:x.6s linear infinite}
```

## prints {"mode":"copy"}: code

```
a{-webkit-animation:x .6s linear;animation:x .6s linear;-webkit-animation-iteration-count:infinite;animation-iteration-count:infinite}
```
