## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,17|12,16] whitespace[17,20] function[20,25|20,24] function[25,29|25,28] ident[29,34] right-parenthesis[34,35] whitespace[35,36] delim[36,37] whitespace[37,38] number[38,40]integer right-parenthesis[40,41] comma[41,42] whitespace[42,45] percentage[45,48|45,47]integer comma[48,49] whitespace[49,50] percentage[50,53|50,52]integer comma[53,54] whitespace[54,57] number[57,60]number whitespace[60,62] right-parenthesis[62,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[2,66]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,63] name="color" name[5,10] value[12,63]
      value: Function[12,63] name="HSLA" name[12,16]
        value[0]: Whitespace[17,20] value="\n\t\t"
        value[1]: Function[20,41] name="calc" name[20,24]
          value[0]: Function[25,35] name="var" name[25,28]
            value: Ident[29,34] value="--hue"
          value[1]: Whitespace[35,36] value=" "
          value[2]: Delim[36,37] value="+"
          value[3]: Whitespace[37,38] value=" "
          value[4]: Number[38,40] value=30 integer value[38,40]
        value[2]: Comma[41,42] value=","
        value[3]: Whitespace[42,45] value="\n\t\t"
        value[4]: Percentage[45,48] value=28 integer value[45,47]
        value[5]: Comma[48,49] value=","
        value[6]: Whitespace[49,50] value=" "
        value[7]: Percentage[50,53] value=50 integer value[50,52]
        value[8]: Comma[53,54] value=","
        value[9]: Whitespace[54,57] value="\n\t\t"
        value[10]: Number[57,60] value=0.2 value[57,60]
        value[11]: Whitespace[60,62] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  color: HSLA(calc(var(--hue) + 30), 28%, 50%, 0.2);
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
		calc(var(--hue) + 30),
		28%, 50%,
		0.2
	);
}
```
