## tokenizes: tokens

```
whitespace[0,4] comment[4,17|6,15|4,6]/* whitespace[17,18] at-keyword[18,24|19,24] whitespace[24,28] left-parenthesis[28,29] ident[29,38] colon[38,39] whitespace[39,40] dimension[40,43|40,41|41,43]integer right-parenthesis[43,44] whitespace[44,45] left-curly-bracket[45,46] whitespace[46,51] ident[51,52] whitespace[52,53] left-curly-bracket[53,54] whitespace[54,55] ident[55,60] colon[60,61] whitespace[61,62] ident[62,66] semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] whitespace[69,73] right-curly-bracket[73,74] whitespace[74,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[18,74] name="media" name[19,24] block[45,74]
    prelude[0]: Whitespace[24,28] value="\n\t\t\t"
    prelude[1]: SimpleBlock[28,44] value="("
      value[0]: Ident[29,38] value="min-width"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Dimension[40,43] name="px" value=0 integer name[41,43] value[40,41]
    prelude[2]: Whitespace[44,45] value=" "
    rules: QualifiedRule[51,69] block[53,69]
      prelude[0]: Ident[51,52] value="a"
      prelude[1]: Whitespace[52,53] value=" "
      declarations: Declaration[55,66] name="color" name[55,60] value[62,66]
        value: Ident[62,66] value="pink"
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

			/* comment */ @media
			(min-width: 0px) {
				a { color: pink; }
			}
		
```
