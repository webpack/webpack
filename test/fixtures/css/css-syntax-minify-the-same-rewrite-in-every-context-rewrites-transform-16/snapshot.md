## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,20] colon[20,21] function[21,33|21,32] function[33,38|33,37] percentage[38,40|38,39]integer whitespace[40,41] delim[41,42] whitespace[42,43] dimension[43,46|43,44|44,46]integer right-parenthesis[46,47] comma[47,48] number[48,49]integer comma[49,50] function[50,55|50,54] percentage[55,57|55,56]integer whitespace[57,58] delim[58,59] whitespace[59,60] dimension[60,63|60,61|61,63]integer right-parenthesis[63,64] right-parenthesis[64,65] right-curly-bracket[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules: QualifiedRule[0,67] block[2,67]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,66] block[10,66]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,65] name="transform" name[11,20] value[21,65]
        value: Function[21,65] name="translate3d" name[21,32]
          value[0]: Function[33,47] name="calc" name[33,37]
            value[0]: Percentage[38,40] value=0 integer value[38,39]
            value[1]: Whitespace[40,41] value=" "
            value[2]: Delim[41,42] value="+"
            value[3]: Whitespace[42,43] value=" "
            value[4]: Dimension[43,46] name="px" value=1 integer name[44,46] value[43,44]
          value[1]: Comma[47,48] value=","
          value[2]: Number[48,49] value=0 integer value[48,49]
          value[3]: Comma[49,50] value=","
          value[4]: Function[50,64] name="calc" name[50,54]
            value[0]: Percentage[55,57] value=0 integer value[55,56]
            value[1]: Whitespace[57,58] value=" "
            value[2]: Delim[58,59] value="+"
            value[3]: Whitespace[59,60] value=" "
            value[4]: Dimension[60,63] name="px" value=2 integer name[61,63] value[60,61]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
