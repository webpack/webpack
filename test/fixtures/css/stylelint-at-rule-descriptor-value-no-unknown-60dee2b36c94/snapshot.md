## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,17|7,16] at-keyword[17,26|18,26] right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,31] at-keyword[31,40|32,40] whitespace[40,41] left-parenthesis[41,42] ident[42,57] colon[57,58] whitespace[58,59] ident[59,63] right-parenthesis[63,64] whitespace[64,65] left-curly-bracket[65,66] whitespace[66,69] at-keyword[69,79|70,79] whitespace[79,80] left-curly-bracket[80,81] whitespace[81,85] at-keyword[85,94|86,94] semicolon[94,95] whitespace[95,98] right-curly-bracket[98,99] whitespace[99,101] right-curly-bracket[101,102] whitespace[102,103] right-curly-bracket[103,104] whitespace[104,106] ident[106,110] whitespace[110,111] left-curly-bracket[111,112] whitespace[112,114] at-keyword[114,120|115,120] whitespace[120,121] ident[121,130] whitespace[130,131] left-curly-bracket[131,132] whitespace[132,135] ident[135,150] colon[150,151] whitespace[151,152] ident[152,155] semicolon[155,156] whitespace[156,158] right-curly-bracket[158,159] whitespace[159,160] right-curly-bracket[160,161] end=161
```

## parses: tree

```
Stylesheet[0,161]
  rules[0]: AtRule[0,104] name="mixin" name[1,6] block[28,104]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,27] name="--qux-baz" name[7,16]
      value: AtKeyword[17,26] value="contents" name[18,26]
    prelude[2]: Whitespace[27,28] value=" "
    rules: AtRule[31,102] name="supports" name[32,40] block[65,102]
      prelude[0]: Whitespace[40,41] value=" "
      prelude[1]: SimpleBlock[41,64] value="("
        value[0]: Ident[42,57] value="overflow-anchor"
        value[1]: Colon[57,58] value=":"
        value[2]: Whitespace[58,59] value=" "
        value[3]: Ident[59,63] value="auto"
      prelude[2]: Whitespace[64,65] value=" "
      rules: AtRule[69,99] name="font-face" name[70,79] block[80,99]
        prelude: Whitespace[79,80] value=" "
        rules: AtRule[85,94] name="contents" name[86,94]
  rules[1]: QualifiedRule[106,161] block[111,161]
    prelude[0]: Ident[106,110] value="body"
    prelude[1]: Whitespace[110,111] value=" "
    rules: AtRule[114,159] name="apply" name[115,120] block[131,159]
      prelude[0]: Whitespace[120,121] value=" "
      prelude[1]: Ident[121,130] value="--qux-baz"
      prelude[2]: Whitespace[130,131] value=" "
      declarations: Declaration[135,155] name="ascent-override" name[135,150] value[152,155]
        value: Ident[152,155] value="foo"
```

## prints {"mode":"beautify"}: code

```
@mixin --qux-baz(@contents) {
  @supports (overflow-anchor: auto) {
    @font-face {
      @contents;
    }
  }
}

body {
  @apply --qux-baz {
    ascent-override: foo;
  }
}

```

## prints {"mode":"minify"}: code

```
@mixin --qux-baz(@contents){@supports(overflow-anchor:auto){@font-face{@contents}}}body{@apply --qux-baz{ascent-override:foo}}
```

## prints {"mode":"copy"}: code

```
@mixin --qux-baz(@contents) {
	@supports (overflow-anchor: auto) {
		@font-face {
			@contents;
		}
	}
}

body {
	@apply --qux-baz {
		ascent-override: foo;
	}
}
```
