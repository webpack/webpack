## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,24] comma[24,25] whitespace[25,26] dimension[26,30|26,28|28,30]integer comma[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="width" name[4,9] value[11,36]
      value: Function[11,36] name="round" name[11,16]
        value[0]: Ident[17,24] value="nearest"
        value[1]: Comma[24,25] value=","
        value[2]: Whitespace[25,26] value=" "
        value[3]: Dimension[26,30] name="px" value=10 integer name[28,30] value[26,28]
        value[4]: Comma[30,31] value=","
        value[5]: Whitespace[31,32] value=" "
        value[6]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  width: round(nearest, 10px, 1px);
}

```

## prints {"mode":"minify"}: code

```
a{width:round(nearest,10px,1px)}
```

## prints {"mode":"copy"}: code

```
a { width: round(nearest, 10px, 1px); }
```
