## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,17|12,16] whitespace[17,20] function[20,25|20,24] function[25,29|25,28] ident[29,34] right-parenthesis[34,35] whitespace[35,36] delim[36,37] whitespace[37,38] number[38,40]integer right-parenthesis[40,41] whitespace[41,42] comment[42,55|44,53|42,44]/* comma[55,56] whitespace[56,59] percentage[59,62|59,61]integer comma[62,63] whitespace[63,64] percentage[64,67|64,66]integer whitespace[67,68] comment[68,81|70,79|68,70]/* whitespace[81,84] comma[84,85] whitespace[85,86] number[86,89]number whitespace[89,91] right-parenthesis[91,92] semicolon[92,93] whitespace[93,94] right-curly-bracket[94,95] end=95
```

## parses: tree

```
Stylesheet[0,95]
  rules: QualifiedRule[0,95] block[2,95]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,92] name="color" name[5,10] value[12,92]
      value: Function[12,92] name="HSLA" name[12,16]
        value[0]: Whitespace[17,20] value="\n\t\t"
        value[1]: Function[20,41] name="calc" name[20,24]
          value[0]: Function[25,35] name="var" name[25,28]
            value: Ident[29,34] value="--hue"
          value[1]: Whitespace[35,36] value=" "
          value[2]: Delim[36,37] value="+"
          value[3]: Whitespace[37,38] value=" "
          value[4]: Number[38,40] value=30 integer value[38,40]
        value[2]: Whitespace[41,42] value=" "
        value[3]: Comma[55,56] value=","
        value[4]: Whitespace[56,59] value="\n\t\t"
        value[5]: Percentage[59,62] value=28 integer value[59,61]
        value[6]: Comma[62,63] value=","
        value[7]: Whitespace[63,64] value=" "
        value[8]: Percentage[64,67] value=50 integer value[64,66]
        value[9]: Whitespace[67,68] value=" "
        value[10]: Whitespace[81,84] value="\n\t\t"
        value[11]: Comma[84,85] value=","
        value[12]: Whitespace[85,86] value=" "
        value[13]: Number[86,89] value=0.2 value[86,89]
        value[14]: Whitespace[89,91] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  color: HSLA(calc(var(--hue) + 30) /* comment */, 28%, 50% /* comment */, 0.2);
}

```

## prints {"mode":"minify"}: code

```
a{color:HSLA(calc(var(--hue) + 30),28%,50%,.2)}
```

## prints {"mode":"copy"}: code

```
a {
	color: HSLA(
		calc(var(--hue) + 30) /* comment */,
		28%, 50% /* comment */
		, 0.2
	);
}
```
