## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,17|12,16] whitespace[17,20] function[20,25|20,24] function[25,29|25,28] ident[29,34] right-parenthesis[34,35] whitespace[35,36] delim[36,37] whitespace[37,38] number[38,40]integer right-parenthesis[40,41] whitespace[41,44] percentage[44,47|44,46]integer whitespace[47,48] percentage[48,51|48,50]integer whitespace[51,52] delim[52,53] whitespace[53,56] number[56,59]number whitespace[59,61] right-parenthesis[61,62] semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[0,65] block[2,65]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,62] name="color" name[5,10] value[12,62]
      value: Function[12,62] name="HSLA" name[12,16]
        value[0]: Whitespace[17,20] value="\n\t\t"
        value[1]: Function[20,41] name="calc" name[20,24]
          value[0]: Function[25,35] name="var" name[25,28]
            value: Ident[29,34] value="--hue"
          value[1]: Whitespace[35,36] value=" "
          value[2]: Delim[36,37] value="+"
          value[3]: Whitespace[37,38] value=" "
          value[4]: Number[38,40] value=30 integer value[38,40]
        value[2]: Whitespace[41,44] value="\n\t\t"
        value[3]: Percentage[44,47] value=28 integer value[44,46]
        value[4]: Whitespace[47,48] value=" "
        value[5]: Percentage[48,51] value=50 integer value[48,50]
        value[6]: Whitespace[51,52] value=" "
        value[7]: Delim[52,53] value="/"
        value[8]: Whitespace[53,56] value="\n\t\t"
        value[9]: Number[56,59] value=0.2 value[56,59]
        value[10]: Whitespace[59,61] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  color: HSLA(calc(var(--hue) + 30) 28% 50% / 0.2);
}

```

## prints {"mode":"minify"}: code

```
a{color:HSLA(calc(var(--hue) + 30) 28% 50% / .2)}
```

## prints {"mode":"copy"}: code

```
a {
	color: HSLA(
		calc(var(--hue) + 30)
		28% 50% /
		0.2
	);
}
```
