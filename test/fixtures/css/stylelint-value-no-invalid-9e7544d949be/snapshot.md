## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] function[16,21|16,20] dimension[21,24|21,22|22,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] number[27,28]integer right-parenthesis[28,29] comma[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="height" name[4,10] value[12,35]
      value: Function[12,35] name="min" name[12,15]
        value[0]: Function[16,29] name="calc" name[16,20]
          value[0]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
          value[1]: Whitespace[24,25] value=" "
          value[2]: Delim[25,26] value="+"
          value[3]: Whitespace[26,27] value=" "
          value[4]: Number[27,28] value=1 integer value[27,28]
        value[1]: Comma[29,30] value=","
        value[2]: Whitespace[30,31] value=" "
        value[3]: Dimension[31,34] name="px" value=2 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  height: min(calc(1px + 1), 2px);
}

```

## prints {"mode":"minify"}: code

```
a{height:min(calc(1px + 1),2px)}
```

## prints {"mode":"copy"}: code

```
a { height: min(calc(1px + 1), 2px); }
```
