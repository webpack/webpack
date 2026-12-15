## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,21|11,20] ident[21,25] comma[25,26] whitespace[26,27] function[27,33|27,32] ident[33,35] comma[35,36] whitespace[36,37] ident[37,41] comma[41,42] whitespace[42,43] dimension[43,46|43,44|44,46]integer right-parenthesis[46,47] right-parenthesis[47,48] semicolon[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,48] name="width" name[4,9] value[11,48]
      value: Function[11,48] name="calc-size" name[11,20]
        value[0]: Ident[21,25] value="auto"
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Function[27,47] name="round" name[27,32]
          value[0]: Ident[33,35] value="up"
          value[1]: Comma[35,36] value=","
          value[2]: Whitespace[36,37] value=" "
          value[3]: Ident[37,41] value="size"
          value[4]: Comma[41,42] value=","
          value[5]: Whitespace[42,43] value=" "
          value[6]: Dimension[43,46] name="px" value=1 integer name[44,46] value[43,44]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc-size(auto, round(up, size, 1px));
}

```

## prints {"mode":"minify"}: code

```
a{width:calc-size(auto,round(up,size,1px))}
```

## prints {"mode":"copy"}: code

```
a { width: calc-size(auto, round(up, size, 1px)); }
```
