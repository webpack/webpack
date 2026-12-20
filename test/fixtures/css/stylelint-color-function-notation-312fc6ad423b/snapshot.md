## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] function[16,20|16,19] ident[20,25] right-parenthesis[25,26] comma[26,27] whitespace[27,28] number[28,31]number right-parenthesis[31,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="rgba" name[11,15]
        value[0]: Function[16,26] name="VaR" name[16,19]
          value: Ident[20,25] value="--bar"
        value[1]: Comma[26,27] value=","
        value[2]: Whitespace[27,28] value=" "
        value[3]: Number[28,31] value=0.5 value[28,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgba(VaR(--bar), 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgba(VaR(--bar),.5)}
```

## prints {"mode":"copy"}: code

```
a { color: rgba(VaR(--bar), 0.5); }
```
