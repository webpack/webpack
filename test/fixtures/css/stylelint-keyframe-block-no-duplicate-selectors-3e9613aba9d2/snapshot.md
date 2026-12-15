## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,18] ident[18,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,27] comment[27,42|29,40|27,29]/* whitespace[42,44] ident[44,48] comma[48,49] whitespace[49,50] comment[50,65|52,63|50,52]/* whitespace[65,67] ident[67,71] comma[71,72] whitespace[72,74] comment[74,89|76,87|74,76]/* whitespace[89,91] ident[91,95] whitespace[95,97] left-curly-bracket[97,98] right-curly-bracket[98,99] whitespace[99,100] right-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules: AtRule[0,101] name="keyframes" name[1,10] block[15,101]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[18,25] block[23,25]
      prelude[0]: Ident[18,22] value="from"
      prelude[1]: Whitespace[22,23] value=" "
    rules[1]: QualifiedRule[44,99] block[97,99]
      prelude[0]: Ident[44,48] value="from"
      prelude[1]: Comma[48,49] value=","
      prelude[2]: Whitespace[49,50] value=" "
      prelude[3]: Whitespace[65,67] value="\n\t"
      prelude[4]: Ident[67,71] value="from"
      prelude[5]: Comma[71,72] value=","
      prelude[6]: Whitespace[72,74] value="\n\t"
      prelude[7]: Whitespace[89,91] value="\n\t"
      prelude[8]: Ident[91,95] value="from"
      prelude[9]: Whitespace[95,97] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
  }
  /* a comment */
  from, /* a comment */
  from,
  /* a comment */
  from {
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {
	from {}
	/* a comment */
	from, /* a comment */
	from,
	/* a comment */
	from
	{}
}
```
