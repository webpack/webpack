## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,18] whitespace[18,19] function[19,25|19,24] percentage[25,28|25,27]integer whitespace[28,29] number[29,31]number whitespace[31,32] number[32,34]integer right-parenthesis[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] number[40,42]integer right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="color" name[2,7] value[8,43]
      value: Function[8,43] name="oklch" name[8,13]
        value[0]: Ident[14,18] value="from"
        value[1]: Whitespace[18,19] value=" "
        value[2]: Function[19,35] name="oklch" name[19,24]
          value[0]: Percentage[25,28] value=70 integer value[25,27]
          value[1]: Whitespace[28,29] value=" "
          value[2]: Number[29,31] value=0.3 value[29,31]
          value[3]: Whitespace[31,32] value=" "
          value[4]: Number[32,34] value=30 integer value[32,34]
        value[3]: Whitespace[35,36] value=" "
        value[4]: Ident[36,37] value="l"
        value[5]: Whitespace[37,38] value=" "
        value[6]: Ident[38,39] value="c"
        value[7]: Whitespace[39,40] value=" "
        value[8]: Number[40,42] value=70 integer value[40,42]
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from oklch(70% 0.3 30) l c 70);
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(.7 .3 70)}
```

## prints {"mode":"copy"}: code

```
a{color:oklch(from oklch(70% .3 30) l c 70)}
```
