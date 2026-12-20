## tokenizes: tokens

```
whitespace[0,4] comment[4,17|6,15|4,6]/* whitespace[17,18] ident[18,19] comma[19,20] whitespace[20,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] whitespace[27,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,43] semicolon[43,44] whitespace[44,48] right-curly-bracket[48,49] whitespace[49,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[18,49] block[26,49]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Comma[19,20] value=","
    prelude[2]: Whitespace[20,24] value="\n\t\t\t"
    prelude[3]: Ident[24,25] value="b"
    prelude[4]: Whitespace[25,26] value=" "
    declarations: Declaration[32,43] name="color" name[32,37] value[39,43]
      value: Ident[39,43] value="pink"
```

## prints {"mode":"beautify"}: code

```
/* comment */
a,
b {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a,b{color:pink}
```

## prints {"mode":"copy"}: code

```

			/* comment */ a,
			b {
				color: pink;
			}
		
```
