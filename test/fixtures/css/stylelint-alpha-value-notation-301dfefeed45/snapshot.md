## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,17|11,16] ident[17,21] whitespace[21,22] hash[22,26|23,26]# whitespace[26,27] percentage[27,33|27,32]number whitespace[33,34] number[34,39]number whitespace[39,40] number[40,42]integer whitespace[42,43] delim[43,44] whitespace[44,45] function[45,49|45,48] ident[49,56] right-parenthesis[56,57] right-parenthesis[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,59] name="color" name[4,9] value[11,58]
      value: Function[11,58] name="oklch" name[11,16]
        value[0]: Ident[17,21] value="from"
        value[1]: Whitespace[21,22] value=" "
        value[2]: Hash[22,26] value="fff" id name[23,26]
        value[3]: Whitespace[26,27] value=" "
        value[4]: Percentage[27,33] value=56.29 value[27,32]
        value[5]: Whitespace[33,34] value=" "
        value[6]: Number[34,39] value=19.86 value[34,39]
        value[7]: Whitespace[39,40] value=" "
        value[8]: Number[40,42] value=10 integer value[40,42]
        value[9]: Whitespace[42,43] value=" "
        value[10]: Delim[43,44] value="/"
        value[11]: Whitespace[44,45] value=" "
        value[12]: Function[45,57] name="var" name[45,48]
          value: Ident[49,56] value="--alpha"
```

## prints {"mode":"beautify"}: code

```
a {
  color: oklch(from #fff 56.29% 19.86 10 / var(--alpha));
}

```

## prints {"mode":"minify"}: code

```
a{color:oklch(from #fff 56.29% 19.86 10 / var(--alpha))}
```

## prints {"mode":"copy"}: code

```
a { color: oklch(from #fff 56.29% 19.86 10 / var(--alpha)) }
```
