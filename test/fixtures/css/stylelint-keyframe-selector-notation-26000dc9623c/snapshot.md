## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,18] comment[18,78|20,76|18,20]/* whitespace[78,80] ident[80,84] comma[84,85] whitespace[85,86] comment[86,146|88,144|86,88]/* whitespace[146,148] ident[148,152] comma[152,153] whitespace[153,155] comment[155,215|157,213|155,157]/* whitespace[215,217] ident[217,221] whitespace[221,223] left-curly-bracket[223,224] right-curly-bracket[224,225] whitespace[225,226] right-curly-bracket[226,227] end=227
```

## parses: tree

```
Stylesheet[0,227]
  rules: AtRule[0,227] name="keyframes" name[1,10] block[15,227]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules: QualifiedRule[80,225] block[223,225]
      prelude[0]: Ident[80,84] value="from"
      prelude[1]: Comma[84,85] value=","
      prelude[2]: Whitespace[85,86] value=" "
      prelude[3]: Whitespace[146,148] value="\n\t"
      prelude[4]: Ident[148,152] value="from"
      prelude[5]: Comma[152,153] value=","
      prelude[6]: Whitespace[153,155] value="\n\t"
      prelude[7]: Whitespace[215,217] value="\n\t"
      prelude[8]: Ident[217,221] value="from"
      prelude[9]: Whitespace[221,223] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  /* stylelint-disable-next-line keyframe-selector-notation */
  from, /* stylelint-disable-next-line keyframe-selector-notation */
  from,
  /* stylelint-disable-next-line keyframe-selector-notation */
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
	/* stylelint-disable-next-line keyframe-selector-notation */
	from, /* stylelint-disable-next-line keyframe-selector-notation */
	from,
	/* stylelint-disable-next-line keyframe-selector-notation */
	from
	{}
}
```
