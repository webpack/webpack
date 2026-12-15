## tokenizes: tokens

```
whitespace[0,4] at-keyword[4,10|5,10] whitespace[10,14] left-parenthesis[14,15] ident[15,24] colon[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] comment[33,46|35,44|33,35]/* whitespace[46,51] ident[51,52] whitespace[52,53] left-curly-bracket[53,54] whitespace[54,55] ident[55,60] colon[60,61] whitespace[61,62] ident[62,66] semicolon[66,67] whitespace[67,68] right-curly-bracket[68,69] whitespace[69,73] right-curly-bracket[73,74] whitespace[74,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[4,74] name="media" name[5,10] block[31,74]
    prelude[0]: Whitespace[10,14] value="\n\t\t\t"
    prelude[1]: SimpleBlock[14,30] value="("
      value[0]: Ident[15,24] value="min-width"
      value[1]: Colon[24,25] value=":"
      value[2]: Whitespace[25,26] value=" "
      value[3]: Dimension[26,29] name="px" value=0 integer name[27,29] value[26,27]
    prelude[2]: Whitespace[30,31] value=" "
    rules: QualifiedRule[51,69] block[53,69]
      prelude[0]: Ident[51,52] value="a"
      prelude[1]: Whitespace[52,53] value=" "
      declarations: Declaration[55,66] name="color" name[55,60] value[62,66]
        value: Ident[62,66] value="pink"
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

			@media
			(min-width: 0px) { /* comment */
				a { color: pink; }
			}
		
```
