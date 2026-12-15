## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,13|7,12] right-parenthesis[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,18] at-keyword[18,27|19,27] whitespace[27,28] left-parenthesis[28,29] ident[29,38] colon[38,39] whitespace[39,40] ident[40,46] right-parenthesis[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,52] ident[52,61] colon[61,62] whitespace[62,63] ident[63,69] semicolon[69,70] whitespace[70,72] right-curly-bracket[72,73] whitespace[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: AtRule[0,75] name="mixin" name[1,6] block[15,75]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,14] name="--foo" name[7,12]
    prelude[2]: Whitespace[14,15] value=" "
    rules: AtRule[18,73] name="supports" name[19,27] block[48,73]
      prelude[0]: Whitespace[27,28] value=" "
      prelude[1]: SimpleBlock[28,47] value="("
        value[0]: Ident[29,38] value="text-wrap"
        value[1]: Colon[38,39] value=":"
        value[2]: Whitespace[39,40] value=" "
        value[3]: Ident[40,46] value="pretty"
      prelude[2]: Whitespace[47,48] value=" "
      declarations: Declaration[52,69] name="text-wrap" name[52,61] value[63,69]
        value: Ident[63,69] value="pretty"
```

## prints {"mode":"beautify"}: code

```
@mixin --foo() {
  @supports (text-wrap: pretty) {
    text-wrap: pretty;
  }
}

```

## prints {"mode":"minify"}: code

```
@mixin --foo(){@supports(text-wrap:pretty){text-wrap:pretty}}
```

## prints {"mode":"copy"}: code

```
@mixin --foo() {
	@supports (text-wrap: pretty) {
		text-wrap: pretty;
	}
}
```
