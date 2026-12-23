## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] dimension[16,22|16,18|18,22]integer comma[22,23] whitespace[23,24] dimension[24,29|24,25|25,29]integer dimension[29,35|29,31|31,35]integer right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="rotate" name[4,10] value[12,36]
      value: Function[12,36] name="rem" name[12,15]
        value[0]: Dimension[16,22] name="turn" value=10 integer name[18,22] value[16,18]
        value[1]: Comma[22,23] value=","
        value[2]: Whitespace[23,24] value=" "
        value[3]: Dimension[24,29] name="turn" value=2 integer name[25,29] value[24,25]
        value[4]: Dimension[29,35] name="turn" value=1 integer name[31,35] value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  rotate: rem(10turn, 2turn +1turn);
}

```

## prints {"mode":"minify"}: code

```
a{rotate:rem(10turn,2turn 1turn)}
```

## prints {"mode":"copy"}: code

```
a { rotate: rem(10turn, 2turn+1turn); }
```
