## tokenizes: tokens

```
whitespace[0,4] comment[4,17|6,15|4,6]/* whitespace[17,18] at-keyword[18,24|19,24] whitespace[24,25] left-parenthesis[25,26] ident[26,35] colon[35,36] whitespace[36,37] dimension[37,40|37,38|38,40]integer right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,48] ident[48,49] whitespace[49,50] left-curly-bracket[50,51] whitespace[51,52] ident[52,57] colon[57,58] whitespace[58,59] ident[59,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] whitespace[66,70] right-curly-bracket[70,71] whitespace[71,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: AtRule[18,71] name="media" name[19,24] block[42,71]
    prelude[0]: Whitespace[24,25] value=" "
    prelude[1]: SimpleBlock[25,41] value="("
      value[0]: Ident[26,35] value="min-width"
      value[1]: Colon[35,36] value=":"
      value[2]: Whitespace[36,37] value=" "
      value[3]: Dimension[37,40] name="px" value=0 integer name[38,40] value[37,38]
    prelude[2]: Whitespace[41,42] value=" "
    rules: QualifiedRule[48,66] block[50,66]
      prelude[0]: Ident[48,49] value="a"
      prelude[1]: Whitespace[49,50] value=" "
      declarations: Declaration[52,63] name="color" name[52,57] value[59,63]
        value: Ident[59,63] value="pink"
```

## prints {"mode":"beautify"}: code

```
/* comment */
@media (min-width: 0px) {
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

			/* comment */ @media (min-width: 0px) {
				a { color: pink; }
			}
		
```
