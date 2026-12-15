## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,16|12,15] whitespace[16,19] number[19,22]integer whitespace[22,23] comment[23,36|25,34|23,25]/* whitespace[36,39] percentage[39,42|39,41]integer whitespace[42,45] percentage[45,48|45,47]integer whitespace[48,51] comment[51,64|53,62|51,53]/* whitespace[64,65] delim[65,66] whitespace[66,67] percentage[67,70|67,69]integer whitespace[70,72] right-parenthesis[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[2,75]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,74] name="color" name[5,10] value[12,73]
      value: Function[12,73] name="hsl" name[12,15]
        value[0]: Whitespace[16,19] value="\n\t\t"
        value[1]: Number[19,22] value=270 integer value[19,22]
        value[2]: Whitespace[22,23] value=" "
        value[3]: Whitespace[36,39] value="\n\t\t"
        value[4]: Percentage[39,42] value=60 integer value[39,41]
        value[5]: Whitespace[42,45] value="\n\t\t"
        value[6]: Percentage[45,48] value=50 integer value[45,47]
        value[7]: Whitespace[48,51] value="\n\t\t"
        value[8]: Whitespace[64,65] value=" "
        value[9]: Delim[65,66] value="/"
        value[10]: Whitespace[66,67] value=" "
        value[11]: Percentage[67,70] value=15 integer value[67,69]
        value[12]: Whitespace[70,72] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(270 /* comment */ 60% 50% /* comment */ / 15%);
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
		270 /* comment */
		60%
		50%
		/* comment */ / 15%
	)
}
```
