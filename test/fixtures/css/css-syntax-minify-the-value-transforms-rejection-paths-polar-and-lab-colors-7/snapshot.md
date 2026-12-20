## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] percentage[10,17|10,16]number whitespace[17,18] percentage[18,24|18,23]number whitespace[24,25] percentage[25,31|25,30]number right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="x" name[2,3] value[4,32]
      value: Function[4,32] name="oklab" name[4,9]
        value[0]: Percentage[10,17] value=40.101 value[10,16]
        value[1]: Whitespace[17,18] value=" "
        value[2]: Percentage[18,24] value=0.1147 value[18,23]
        value[3]: Whitespace[24,25] value=" "
        value[4]: Percentage[25,31] value=0.0453 value[25,30]
```

## prints {"mode":"beautify"}: code

```
a {
  x: oklab(40.101% 0.1147% 0.0453%);
}

```

## prints {"mode":"minify"}: code

```
a{x:#484848}
```

## prints {"mode":"copy"}: code

```
a{x:oklab(40.101% .1147% .0453%)}
```
