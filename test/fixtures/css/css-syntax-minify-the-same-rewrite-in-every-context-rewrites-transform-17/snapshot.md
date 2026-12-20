## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,20] colon[20,21] function[21,33|21,32] dimension[33,36|33,34|34,36]integer comma[36,37] number[37,38]integer comma[38,39] function[39,44|39,43] percentage[44,46|44,45]integer whitespace[46,47] delim[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer right-parenthesis[52,53] right-parenthesis[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,55] block[10,55]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,54] name="transform" name[11,20] value[21,54]
        value: Function[21,54] name="translate3d" name[21,32]
          value[0]: Dimension[33,36] name="px" value=1 integer name[34,36] value[33,34]
          value[1]: Comma[36,37] value=","
          value[2]: Number[37,38] value=0 integer value[37,38]
          value[3]: Comma[38,39] value=","
          value[4]: Function[39,53] name="calc" name[39,43]
            value[0]: Percentage[44,46] value=0 integer value[44,45]
            value[1]: Whitespace[46,47] value=" "
            value[2]: Delim[47,48] value="+"
            value[3]: Whitespace[48,49] value=" "
            value[4]: Dimension[49,52] name="px" value=2 integer name[50,52] value[49,50]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    transform: translate3d(1px, 0, calc(0% + 2px));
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
.p{&:hover{transform:translate3d(1px,0,calc(0% + 2px))}}
```
