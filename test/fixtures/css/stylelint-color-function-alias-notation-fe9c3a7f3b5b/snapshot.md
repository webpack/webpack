## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,16|12,15] whitespace[16,19] function[19,24|19,23] function[24,28|24,27] ident[28,33] right-parenthesis[33,34] whitespace[34,35] delim[35,36] whitespace[36,37] number[37,39]integer right-parenthesis[39,40] whitespace[40,43] percentage[43,46|43,45]integer whitespace[46,47] percentage[47,50|47,49]integer whitespace[50,51] delim[51,52] whitespace[52,55] number[55,58]number whitespace[58,60] right-parenthesis[60,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,61] name="color" name[5,10] value[12,61]
      value: Function[12,61] name="HSL" name[12,15]
        value[0]: Whitespace[16,19] value="\n\t\t"
        value[1]: Function[19,40] name="calc" name[19,23]
          value[0]: Function[24,34] name="var" name[24,27]
            value: Ident[28,33] value="--hue"
          value[1]: Whitespace[34,35] value=" "
          value[2]: Delim[35,36] value="+"
          value[3]: Whitespace[36,37] value=" "
          value[4]: Number[37,39] value=30 integer value[37,39]
        value[2]: Whitespace[40,43] value="\n\t\t"
        value[3]: Percentage[43,46] value=28 integer value[43,45]
        value[4]: Whitespace[46,47] value=" "
        value[5]: Percentage[47,50] value=50 integer value[47,49]
        value[6]: Whitespace[50,51] value=" "
        value[7]: Delim[51,52] value="/"
        value[8]: Whitespace[52,55] value="\n\t\t"
        value[9]: Number[55,58] value=0.2 value[55,58]
        value[10]: Whitespace[58,60] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  color: HSL(calc(var(--hue) + 30) 28% 50% / 0.2);
}

```

## prints {"mode":"minify"}: code

```
a{color:HSL(calc(var(--hue) + 30) 28% 50% / .2)}
```

## prints {"mode":"copy"}: code

```
a {
	color: HSL(
		calc(var(--hue) + 30)
		28% 50% /
		0.2
	);
}
```
