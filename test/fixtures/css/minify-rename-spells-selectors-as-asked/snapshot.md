## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,3] delim[3,4] string[4,9|5,8] right-square-bracket[9,10] colon[10,11] colon[11,12] ident[12,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,22] ident[22,27] colon[27,28] whitespace[28,29] ident[29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] at-keyword[36,46|37,46] whitespace[46,47] ident[47,54] whitespace[54,55] left-curly-bracket[55,56] whitespace[56,58] percentage[58,60|58,59]integer whitespace[60,61] left-curly-bracket[61,62] whitespace[62,65] ident[65,68] colon[68,69] whitespace[69,70] number[70,71]integer semicolon[71,72] whitespace[72,74] right-curly-bracket[74,75] whitespace[75,76] right-curly-bracket[76,77] whitespace[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: QualifiedRule[0,35] block[19,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,10] value="["
      value[0]: Ident[2,3] value="x"
      value[1]: Delim[3,4] value="="
      value[2]: String[4,9] value="foo" value[5,8]
    prelude[2]: Colon[10,11] value=":"
    prelude[3]: Colon[11,12] value=":"
    prelude[4]: Ident[12,18] value="before"
    prelude[5]: Whitespace[18,19] value=" "
    declarations: Declaration[22,32] name="color" name[22,27] value[29,32]
      value: Ident[29,32] value="red"
  rules[1]: AtRule[36,77] name="keyframes" name[37,46] block[55,77]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: Ident[47,54] value="fade-in"
    prelude[2]: Whitespace[54,55] value=" "
    rules: QualifiedRule[58,75] block[61,75]
      prelude[0]: Percentage[58,60] value=0 integer value[58,59]
      prelude[1]: Whitespace[60,61] value=" "
      declarations: Declaration[65,71] name="top" name[65,68] value[70,71]
        value: Number[70,71] value=0 integer value[70,71]
```

## prints {"mode":"beautify"}: code

```
a[x="foo"]::before {
  color: red;
}
@keyframes fade-in {
  0% {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a[x=foo]:before{color:red}@keyframes fade-in{0%{top:0}}
```

## prints {"mode":"minify","transforms":{"renameKeyframes":true}}: code

```
a[x=foo]:before{color:red}@keyframes a{0%{top:0}}
```

## prints {"mode":"minify","transforms":{"renameKeyframes":true,"normalizeQuotes":false,"shortenSelectors":false}}: code

```
a[x="foo"]::before{color:red}@keyframes a{0%{top:0}}
```

## prints {"mode":"copy"}: code

```
a[x="foo"]::before {
	color: red;
}
@keyframes fade-in {
	0% {
		top: 0;
	}
}

```
