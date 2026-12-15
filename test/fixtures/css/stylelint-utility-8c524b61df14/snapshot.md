## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,12] comment[12,25|14,23|12,14]/* whitespace[25,26] ident[26,39] colon[39,40] whitespace[40,46] dimension[46,49|46,47|47,49]integer whitespace[49,55] number[55,56]integer semicolon[56,57] whitespace[57,61] right-curly-bracket[61,62] whitespace[62,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[4,62] block[6,62]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
    declarations: Declaration[26,56] name="border-radius" name[26,39] value[46,56]
      value[0]: Dimension[46,49] name="em" value=1 integer name[47,49] value[46,47]
      value[1]: Whitespace[49,55] value="\n\t\t\t\t\t"
      value[2]: Number[55,56] value=0 integer value[55,56]
```

## prints {"mode":"beautify"}: code

```
a {
  /* comment */
  border-radius: 1em 0;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1em 0}
```

## prints {"mode":"copy"}: code

```

			a {
				/* comment */ border-radius:
					1em
					0;
			}
		
```
