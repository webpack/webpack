## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,10] colon[10,11] whitespace[11,12] function[12,17|12,16] whitespace[17,20] number[20,23]integer comma[23,24] whitespace[24,25] comment[25,38|27,36|25,27]/* whitespace[38,41] percentage[41,44|41,43]integer comma[44,45] whitespace[45,48] percentage[48,51|48,50]integer comma[51,52] whitespace[52,55] comment[55,68|57,66|55,57]/* whitespace[68,69] percentage[69,72|69,71]integer whitespace[72,74] right-parenthesis[74,75] whitespace[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: QualifiedRule[0,77] block[2,77]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,76] name="color" name[5,10] value[12,75]
      value: Function[12,75] name="hsla" name[12,16]
        value[0]: Whitespace[17,20] value="\n\t\t"
        value[1]: Number[20,23] value=270 integer value[20,23]
        value[2]: Comma[23,24] value=","
        value[3]: Whitespace[24,25] value=" "
        value[4]: Whitespace[38,41] value="\n\t\t"
        value[5]: Percentage[41,44] value=60 integer value[41,43]
        value[6]: Comma[44,45] value=","
        value[7]: Whitespace[45,48] value="\n\t\t"
        value[8]: Percentage[48,51] value=50 integer value[48,50]
        value[9]: Comma[51,52] value=","
        value[10]: Whitespace[52,55] value="\n\t\t"
        value[11]: Whitespace[68,69] value=" "
        value[12]: Percentage[69,72] value=15 integer value[69,71]
        value[13]: Whitespace[72,74] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsla(270, /* comment */ 60%, 50%, /* comment */ 15%);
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
		270, /* comment */
		60%,
		50%,
		/* comment */ 15%
	)
}
```
