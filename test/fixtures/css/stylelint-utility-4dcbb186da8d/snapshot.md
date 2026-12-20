## tokenizes: tokens

```
whitespace[0,4] ident[4,5] comma[5,6] whitespace[6,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] comment[14,27|16,25|14,16]/* whitespace[27,32] ident[32,37] colon[37,38] whitespace[38,39] ident[39,43] semicolon[43,44] whitespace[44,48] right-curly-bracket[48,49] whitespace[49,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[4,49] block[12,49]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Comma[5,6] value=","
    prelude[2]: Whitespace[6,10] value="\n\t\t\t"
    prelude[3]: Ident[10,11] value="b"
    prelude[4]: Whitespace[11,12] value=" "
    declarations: Declaration[32,43] name="color" name[32,37] value[39,43]
      value: Ident[39,43] value="pink"
```

## prints {"mode":"beautify"}: code

```
a,
b {
  /* comment */
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a,b{color:pink}
```

## prints {"mode":"copy"}: code

```

			a,
			b { /* comment */
				color: pink;
			}
		
```
