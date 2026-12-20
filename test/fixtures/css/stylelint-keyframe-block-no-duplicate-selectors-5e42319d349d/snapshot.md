## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,18] ident[18,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,27] comment[27,98|29,96|27,29]/* whitespace[98,100] ident[100,104] comma[104,105] whitespace[105,106] comment[106,177|108,175|106,108]/* whitespace[177,179] ident[179,183] comma[183,184] whitespace[184,186] comment[186,257|188,255|186,188]/* whitespace[257,259] ident[259,263] whitespace[263,265] left-curly-bracket[265,266] right-curly-bracket[266,267] whitespace[267,268] right-curly-bracket[268,269] end=269
```

## parses: tree

```
Stylesheet[0,269]
  rules: AtRule[0,269] name="keyframes" name[1,10] block[15,269]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    rules[0]: QualifiedRule[18,25] block[23,25]
      prelude[0]: Ident[18,22] value="from"
      prelude[1]: Whitespace[22,23] value=" "
    rules[1]: QualifiedRule[100,267] block[265,267]
      prelude[0]: Ident[100,104] value="from"
      prelude[1]: Comma[104,105] value=","
      prelude[2]: Whitespace[105,106] value=" "
      prelude[3]: Whitespace[177,179] value="\n\t"
      prelude[4]: Ident[179,183] value="from"
      prelude[5]: Comma[183,184] value=","
      prelude[6]: Whitespace[184,186] value="\n\t"
      prelude[7]: Whitespace[257,259] value="\n\t"
      prelude[8]: Ident[259,263] value="from"
      prelude[9]: Whitespace[263,265] value="\n\t"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
  from {
  }
  /* stylelint-disable-next-line keyframe-block-no-duplicate-selectors */
  from, /* stylelint-disable-next-line keyframe-block-no-duplicate-selectors */
  from,
  /* stylelint-disable-next-line keyframe-block-no-duplicate-selectors */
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
	/* stylelint-disable-next-line keyframe-block-no-duplicate-selectors */
	from, /* stylelint-disable-next-line keyframe-block-no-duplicate-selectors */
	from,
	/* stylelint-disable-next-line keyframe-block-no-duplicate-selectors */
	from
	{}
}
```
