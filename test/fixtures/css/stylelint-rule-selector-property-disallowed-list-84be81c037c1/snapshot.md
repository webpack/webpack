## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-curly-bracket[19,20] whitespace[20,22] ident[22,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,31] ident[31,38] colon[38,39] whitespace[39,40] number[40,41]integer semicolon[41,42] whitespace[42,44] right-curly-bracket[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="keyframes" name[1,10] block[19,47]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="fade-in"
    prelude[2]: Whitespace[18,19] value=" "
    rules: QualifiedRule[22,45] block[27,45]
      prelude[0]: Ident[22,26] value="from"
      prelude[1]: Whitespace[26,27] value=" "
      declarations: Declaration[31,41] name="opacity" name[31,38] value[40,41]
        value: Number[40,41] value=0 integer value[40,41]
```

## prints {"mode":"beautify"}: code

```
@keyframes fade-in {
  from {
    opacity: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes fade-in{0%{opacity:0}}
```

## prints {"mode":"copy"}: code

```
@keyframes fade-in {
	from {
		opacity: 0;
	}
}
```
