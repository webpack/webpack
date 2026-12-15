## tokenizes: tokens

```
whitespace[0,4] at-keyword[4,10|5,10] whitespace[10,11] left-parenthesis[11,12] ident[12,21] colon[21,22] whitespace[22,23] dimension[23,26|23,24|24,26]integer right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] comment[30,43|32,41|30,32]/* whitespace[43,48] ident[48,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] ident[52,57] colon[57,58] whitespace[58,59] ident[59,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,70] right-curly-bracket[70,71] whitespace[71,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: AtRule[4,71] name="media" name[5,10] block[28,71]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,27] value="("
      value[0]: Ident[12,21] value="min-width"
      value[1]: Colon[21,22] value=":"
      value[2]: Whitespace[22,23] value=" "
      value[3]: Dimension[23,26] name="px" value=0 integer name[24,26] value[23,24]
    prelude[2]: Whitespace[27,28] value=" "
    rules: QualifiedRule[48,66] block[50,66]
      prelude[0]: Ident[48,49] value="a"
      prelude[1]: Whitespace[49,50] value=" "
      declarations: Declaration[52,63] name="color" name[52,57] value[59,63]
        value: Ident[59,63] value="pink"
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 0px) {
  /* comment */
  a {
    color: pink;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=0px){a{color:pink}}
```

## prints {"mode":"copy"}: code

```

			@media (min-width: 0px) { /* comment */
				a { color: pink; }
			}
		
```
