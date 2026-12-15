## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,23] semicolon[23,24] whitespace[24,28] right-curly-bracket[28,29] whitespace[29,30] comment[30,43|32,41|30,32]/* whitespace[43,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[4,29] block[6,29]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
    declarations: Declaration[12,23] name="color" name[12,17] value[19,23]
      value: Ident[19,23] value="pink"
```

## prints {"mode":"beautify"}: code

```
a {
  color: pink;
} /* comment */

```

## prints {"mode":"minify"}: code

```
a{color:pink}
```

## prints {"mode":"copy"}: code

```

			a {
				color: pink;
			} /* comment */
		
```
