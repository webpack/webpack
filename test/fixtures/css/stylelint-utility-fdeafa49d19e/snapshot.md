## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] comment[8,21|10,19|8,10]/* whitespace[21,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,37] semicolon[37,38] whitespace[38,42] right-curly-bracket[42,43] whitespace[43,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[4,43] block[6,43]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
    declarations: Declaration[26,37] name="color" name[26,31] value[33,37]
      value: Ident[33,37] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  color: pink;
}

```

## prints {"mode":"minify"}: code

```
a{color:pink}
```

## prints {"mode":"copy"}: code

```

			a { /* comment */
				color: pink;
			}
		
```
