## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] whitespace[8,12] at-keyword[12,25|13,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules[0]: QualifiedRule[4,8] block[6,8]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
  rules[1]: AtRule[12,28] name="--my-at-rule" name[13,25] block[26,28]
    prelude: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
@--my-at-rule {
}

```

## prints {"mode":"minify"}: code

```
@--my-at-rule{}
```

## prints {"mode":"copy"}: code

```

			a {}
			@--my-at-rule {}
		
```
