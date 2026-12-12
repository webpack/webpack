## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,17|12,16] number[17,20]integer comma[20,21] whitespace[21,22] percentage[22,25|22,24]integer comma[25,26] whitespace[26,27] percentage[27,30|27,29]integer whitespace[30,33] comma[33,34] whitespace[34,35] percentage[35,38|35,37]integer right-parenthesis[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,40] name="color" name[5,10] value[12,39]
      value: Function[12,39] name="hsla" name[12,16]
        value[0]: Number[17,20] value=270 integer value[17,20]
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Percentage[22,25] value=60 integer value[22,24]
        value[4]: Comma[25,26] value=","
        value[5]: Whitespace[26,27] value=" "
        value[6]: Percentage[27,30] value=50 integer value[27,29]
        value[7]: Whitespace[30,33] value="\n\t\t"
        value[8]: Comma[33,34] value=","
        value[9]: Whitespace[34,35] value=" "
        value[10]: Percentage[35,38] value=15 integer value[35,37]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(270, 60%, 50% , 15%);
}
```

## prints {"mode":"minify"}: code

```
a{color:hsla(270,60%,50%,15%)}
```

## prints {"mode":"copy"}: code

```
a {
	color: hsla(270, 60%, 50%
		, 15%)
}
```
