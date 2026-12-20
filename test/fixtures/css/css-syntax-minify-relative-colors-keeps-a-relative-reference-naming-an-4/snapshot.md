## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] ident[17,20] whitespace[20,21] function[21,26|21,25] ident[26,27] delim[27,28] dimension[28,31|28,29|29,31]integer whitespace[31,32] delim[32,33] whitespace[33,34] dimension[34,37|34,35|35,37]integer right-parenthesis[37,38] whitespace[38,39] ident[39,40] whitespace[40,41] ident[41,42] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="color" name[2,7] value[8,43]
      value: Function[8,43] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Ident[17,20] value="red"
        value[3]: Whitespace[20,21] value=" "
        value[4]: Function[21,38] name="calc" name[21,25]
          value[0]: Ident[26,27] value="r"
          value[1]: Delim[27,28] value="*"
          value[2]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
          value[3]: Whitespace[31,32] value=" "
          value[4]: Delim[32,33] value="+"
          value[5]: Whitespace[33,34] value=" "
          value[6]: Dimension[34,37] name="em" value=1 integer name[35,37] value[34,35]
        value[5]: Whitespace[38,39] value=" "
        value[6]: Ident[39,40] value="g"
        value[7]: Whitespace[40,41] value=" "
        value[8]: Ident[41,42] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from red calc(r*1px + 1em) g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from red calc(r*1px + 1em) g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from red calc(r*1px + 1em) g b)}
```
