## tokenizes: tokens

```
whitespace[0,4] comment[4,17|6,15|4,6]/* whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,37] semicolon[37,38] whitespace[38,42] right-curly-bracket[42,43] whitespace[43,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[18,43] block[20,43]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[26,37] name="color" name[26,31] value[33,37]
      value: Ident[33,37] value="pink"
```

## prints {"mode":"beautify"}: code

```
/* comment */
a {
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink}
```

## prints {"mode":"copy"}: code

```

			/* comment */ a {
				color: pink;
			}
		
```
