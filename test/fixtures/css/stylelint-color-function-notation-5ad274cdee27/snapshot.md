## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,16|12,15] number[16,19]integer whitespace[19,20] percentage[20,23|20,22]integer whitespace[23,24] percentage[24,27|24,26]integer whitespace[27,30] delim[30,31] whitespace[31,32] percentage[32,35|32,34]integer right-parenthesis[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,37] name="color" name[5,10] value[12,36]
      value: Function[12,36] name="hsl" name[12,15]
        value[0]: Number[16,19] value=270 integer value[16,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Percentage[20,23] value=60 integer value[20,22]
        value[3]: Whitespace[23,24] value=" "
        value[4]: Percentage[24,27] value=50 integer value[24,26]
        value[5]: Whitespace[27,30] value="\n\t\t"
        value[6]: Delim[30,31] value="/"
        value[7]: Whitespace[31,32] value=" "
        value[8]: Percentage[32,35] value=15 integer value[32,34]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(270 60% 50% / 15%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(270 60% 50% / 15%)}
```

## prints {"mode":"copy"}: code

```
a {
	color: hsl(270 60% 50%
		/ 15%)
}
```
