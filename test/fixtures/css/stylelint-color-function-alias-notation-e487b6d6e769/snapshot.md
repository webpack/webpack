## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,17|12,16] whitespace[17,20] number[20,23]integer whitespace[23,24] comment[24,37|26,35|24,26]/* whitespace[37,40] percentage[40,43|40,42]integer whitespace[43,46] percentage[46,49|46,48]integer whitespace[49,52] comment[52,65|54,63|52,54]/* whitespace[65,66] delim[66,67] whitespace[67,68] percentage[68,71|68,70]integer whitespace[71,73] right-parenthesis[73,74] whitespace[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[2,76]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,75] name="color" name[5,10] value[12,74]
      value: Function[12,74] name="hsla" name[12,16]
        value[0]: Whitespace[17,20] value="\n\t\t"
        value[1]: Number[20,23] value=270 integer value[20,23]
        value[2]: Whitespace[23,24] value=" "
        value[3]: Whitespace[37,40] value="\n\t\t"
        value[4]: Percentage[40,43] value=60 integer value[40,42]
        value[5]: Whitespace[43,46] value="\n\t\t"
        value[6]: Percentage[46,49] value=50 integer value[46,48]
        value[7]: Whitespace[49,52] value="\n\t\t"
        value[8]: Whitespace[65,66] value=" "
        value[9]: Delim[66,67] value="/"
        value[10]: Whitespace[67,68] value=" "
        value[11]: Percentage[68,71] value=15 integer value[68,70]
        value[12]: Whitespace[71,73] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(270 /* comment */ 60% 50% /* comment */ / 15%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsla(270 60% 50% / 15%)}
```

## prints {"mode":"copy"}: code

```
a {
	color: hsla(
		270 /* comment */
		60%
		50%
		/* comment */ / 15%
	)
}
```
