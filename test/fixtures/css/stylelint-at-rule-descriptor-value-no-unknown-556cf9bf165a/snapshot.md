## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,17|7,16] at-keyword[17,26|18,26] right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,31] at-keyword[31,40|32,40] whitespace[40,41] left-parenthesis[41,42] ident[42,57] colon[57,58] whitespace[58,59] ident[59,63] right-parenthesis[63,64] whitespace[64,65] left-curly-bracket[65,66] whitespace[66,69] at-keyword[69,78|70,78] semicolon[78,79] whitespace[79,81] right-curly-bracket[81,82] whitespace[82,83] right-curly-bracket[83,84] whitespace[84,86] ident[86,90] whitespace[90,91] left-curly-bracket[91,92] whitespace[92,94] at-keyword[94,100|95,100] whitespace[100,101] ident[101,110] whitespace[110,111] left-curly-bracket[111,112] whitespace[112,115] at-keyword[115,125|116,125] whitespace[125,126] left-curly-bracket[126,127] whitespace[127,132] ident[132,147] colon[147,148] whitespace[148,149] ident[149,152] semicolon[152,153] whitespace[153,156] right-curly-bracket[156,157] whitespace[157,159] right-curly-bracket[159,160] whitespace[160,161] right-curly-bracket[161,162] end=162
```

## parses: tree

```
Stylesheet[0,162]
  rules[0]: AtRule[0,84] name="mixin" name[1,6] block[28,84]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,27] name="--qux-baz" name[7,16]
      value: AtKeyword[17,26] value="contents" name[18,26]
    prelude[2]: Whitespace[27,28] value=" "
    rules: AtRule[31,82] name="supports" name[32,40] block[65,82]
      prelude[0]: Whitespace[40,41] value=" "
      prelude[1]: SimpleBlock[41,64] value="("
        value[0]: Ident[42,57] value="overflow-anchor"
        value[1]: Colon[57,58] value=":"
        value[2]: Whitespace[58,59] value=" "
        value[3]: Ident[59,63] value="auto"
      prelude[2]: Whitespace[64,65] value=" "
      rules: AtRule[69,78] name="contents" name[70,78]
  rules[1]: QualifiedRule[86,162] block[91,162]
    prelude[0]: Ident[86,90] value="body"
    prelude[1]: Whitespace[90,91] value=" "
    rules: AtRule[94,160] name="apply" name[95,100] block[111,160]
      prelude[0]: Whitespace[100,101] value=" "
      prelude[1]: Ident[101,110] value="--qux-baz"
      prelude[2]: Whitespace[110,111] value=" "
      rules: AtRule[115,157] name="font-face" name[116,125] block[126,157]
        prelude: Whitespace[125,126] value=" "
        declarations: Declaration[132,152] name="ascent-override" name[132,147] value[149,152]
          value: Ident[149,152] value="foo"
```

## prints {"mode":"beautify"}: code

```
@mixin --qux-baz(@contents) {
  @supports (overflow-anchor: auto) {
    @contents;
  }
}

body {
  @apply --qux-baz {
    @font-face {
      ascent-override: foo;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@mixin --qux-baz(@contents){@supports(overflow-anchor:auto){@contents}}body{@apply --qux-baz{@font-face{ascent-override:foo}}}
```

## prints {"mode":"copy"}: code

```
@mixin --qux-baz(@contents) {
	@supports (overflow-anchor: auto) {
		@contents;
	}
}

body {
	@apply --qux-baz {
		@font-face {
		  ascent-override: foo;
		}
	}
}
```
