## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] percentage[17,23|17,22]number whitespace[23,24] number[24,29]number whitespace[29,30] number[30,32]integer whitespace[32,33] delim[33,34] whitespace[34,35] function[35,39|35,38] ident[39,46] right-parenthesis[46,47] right-parenthesis[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[2,50]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,49] name="color" name[4,9] value[11,48]
      value: Function[11,48] name="oklch" name[11,16]
        value[0]: Percentage[17,23] value=56.29 value[17,22]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Number[24,29] value=19.86 value[24,29]
        value[3]: Whitespace[29,30] value=" "
        value[4]: Number[30,32] value=10 integer value[30,32]
        value[5]: Whitespace[32,33] value=" "
        value[6]: Delim[33,34] value="/"
        value[7]: Whitespace[34,35] value=" "
        value[8]: Function[35,47] name="var" name[35,38]
          value: Ident[39,46] value="--alpha"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(56.29% 19.86 10 / var(--alpha));
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(56.29% 19.86 10 / var(--alpha))}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(56.29% 19.86 10 / var(--alpha)) }
```
