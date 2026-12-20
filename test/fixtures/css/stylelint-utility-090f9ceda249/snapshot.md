## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,12] ident[12,25] colon[25,26] whitespace[26,32] dimension[32,35|32,33|33,35]integer whitespace[35,41] number[41,42]integer semicolon[42,43] whitespace[43,44] comment[44,57|46,55|44,46]/* whitespace[57,61] right-curly-bracket[61,62] whitespace[62,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules: QualifiedRule[4,62] block[6,62]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
    declarations: Declaration[12,42] name="border-radius" name[12,25] value[32,42]
      value[0]: Dimension[32,35] name="em" value=1 integer name[33,35] value[32,33]
      value[1]: Whitespace[35,41] value="\n\t\t\t\t\t"
      value[2]: Number[41,42] value=0 integer value[41,42]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1em 0; /* comment */
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1em 0}
```

## prints {"mode":"copy"}: code

```

			a {
				border-radius:
					1em
					0; /* comment */
			}
		
```
