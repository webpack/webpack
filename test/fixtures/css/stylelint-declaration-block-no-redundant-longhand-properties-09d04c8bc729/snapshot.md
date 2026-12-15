## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,28] colon[28,29] whitespace[29,30] dimension[30,34|30,33|33,34]number semicolon[34,35] whitespace[35,36] ident[36,63] colon[63,64] whitespace[64,65] dimension[65,67|65,66|66,67]integer semicolon[67,68] whitespace[68,69] ident[69,96] colon[96,97] whitespace[97,98] ident[98,101] semicolon[101,102] whitespace[102,103] ident[103,137] colon[137,138] whitespace[138,139] ident[139,143] semicolon[143,144] whitespace[144,145] right-curly-bracket[145,146] end=146
```

## parses: tree

```
Stylesheet[0,146]
  rules: QualifiedRule[0,146] block[2,146]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="-WEBKIT-transition-delay" name[4,28] value[30,34]
      value: Dimension[30,34] name="s" value=0.5 name[33,34] value[30,33]
    declarations[1]: Declaration[36,67] name="-webKIT-transition-duration" name[36,63] value[65,67]
      value: Dimension[65,67] name="s" value=2 integer name[66,67] value[65,66]
    declarations[2]: Declaration[69,101] name="-webkit-TRANSITION-property" name[69,96] value[98,101]
      value: Ident[98,101] value="top"
    declarations[3]: Declaration[103,143] name="-webkit-transition-timing-function" name[103,137] value[139,143]
      value: Ident[139,143] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-transition-delay: 0.5s;
  -webkit-transition-duration: 2s;
  -webkit-transition-property: top;
  -webkit-transition-timing-function: ease;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-transition-delay:.5s;-webkit-transition-duration:2s;-webkit-transition-property:top;-webkit-transition-timing-function:ease}
```

## prints {"mode":"copy"}: code

```
a { -WEBKIT-transition-delay: 0.5s; -webKIT-transition-duration: 2s; -webkit-TRANSITION-property: top; -webkit-transition-timing-function: ease; }
```
