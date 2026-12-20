## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,16|12,15] whitespace[16,19] number[19,22]integer whitespace[22,25] percentage[25,28|25,27]integer whitespace[28,31] percentage[31,34|31,33]integer whitespace[34,37] delim[37,38] whitespace[38,39] percentage[39,42|39,41]integer whitespace[42,44] right-parenthesis[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[2,47]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,46] name="color" name[5,10] value[12,45]
      value: Function[12,45] name="hsl" name[12,15]
        value[0]: Whitespace[16,19] value="\n\t\t"
        value[1]: Number[19,22] value=270 integer value[19,22]
        value[2]: Whitespace[22,25] value="\n\t\t"
        value[3]: Percentage[25,28] value=60 integer value[25,27]
        value[4]: Whitespace[28,31] value="\n\t\t"
        value[5]: Percentage[31,34] value=50 integer value[31,33]
        value[6]: Whitespace[34,37] value="\n\t\t"
        value[7]: Delim[37,38] value="/"
        value[8]: Whitespace[38,39] value=" "
        value[9]: Percentage[39,42] value=15 integer value[39,41]
        value[10]: Whitespace[42,44] value="\n\t"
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
	color: hsl(
		270
		60%
		50%
		/ 15%
	)
}
```
