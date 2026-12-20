## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,11] colon[11,12] whitespace[12,13] comment[13,28|15,26|13,15]/* whitespace[28,34] ident[34,37] semicolon[37,38] whitespace[38,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[8,37] name="top" name[8,11] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  top: /* a comment */ red;
}

```

## prints {"mode":"minify"}: code

```
a{top:red}
```

## prints {"mode":"copy"}: code

```
a {
				top: /* a comment */
					red;
			}
```
