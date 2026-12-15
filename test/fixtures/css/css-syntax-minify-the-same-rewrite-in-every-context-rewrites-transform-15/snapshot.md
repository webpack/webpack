## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,15] colon[15,16] function[16,28|16,27] dimension[28,31|28,29|29,31]integer comma[31,32] number[32,33]integer comma[33,34] function[34,39|34,38] percentage[39,41|39,40]integer whitespace[41,42] delim[42,43] whitespace[43,44] dimension[44,47|44,45|45,47]integer right-parenthesis[47,48] right-parenthesis[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[2,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,50] block[5,50]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,49] name="transform" name[6,15] value[16,49]
        value: Function[16,49] name="translate3d" name[16,27]
          value[0]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
          value[1]: Comma[31,32] value=","
          value[2]: Number[32,33] value=0 integer value[32,33]
          value[3]: Comma[33,34] value=","
          value[4]: Function[34,48] name="calc" name[34,38]
            value[0]: Percentage[39,41] value=0 integer value[39,40]
            value[1]: Whitespace[41,42] value=" "
            value[2]: Delim[42,43] value="+"
            value[3]: Whitespace[43,44] value=" "
            value[4]: Dimension[44,47] name="px" value=2 integer name[45,47] value[44,45]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    transform: translate3d(1px, 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
.p{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```
