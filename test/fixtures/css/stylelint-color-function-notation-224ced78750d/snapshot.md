## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,17|12,16] whitespace[17,20] number[20,23]integer comma[23,24] whitespace[24,27] percentage[27,30|27,29]integer comma[30,31] whitespace[31,34] percentage[34,37|34,36]integer comma[37,38] whitespace[38,41] percentage[41,44|41,43]integer whitespace[44,46] right-parenthesis[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,48] name="color" name[5,10] value[12,47]
      value: Function[12,47] name="hsla" name[12,16]
        value[0]: Whitespace[17,20] value="\n\t\t"
        value[1]: Number[20,23] value=270 integer value[20,23]
        value[2]: Comma[23,24] value=","
        value[3]: Whitespace[24,27] value="\n\t\t"
        value[4]: Percentage[27,30] value=60 integer value[27,29]
        value[5]: Comma[30,31] value=","
        value[6]: Whitespace[31,34] value="\n\t\t"
        value[7]: Percentage[34,37] value=50 integer value[34,36]
        value[8]: Comma[37,38] value=","
        value[9]: Whitespace[38,41] value="\n\t\t"
        value[10]: Percentage[41,44] value=15 integer value[41,43]
        value[11]: Whitespace[44,46] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(270, 60%, 50%, 15%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(270,60%,50%,15%)}
```

## prints {"mode":"copy"}: code

```
a {
	color: hsla(
		270,
		60%,
		50%,
		15%
	)
}
```
