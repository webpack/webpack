## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,14] ident[14,25] colon[25,26] whitespace[26,27] string[27,32|28,31] semicolon[32,33] whitespace[33,35] ident[35,38] colon[38,39] whitespace[39,40] function[40,44|40,43] string[44,54|45,53] right-parenthesis[54,55] semicolon[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="font-face" name[1,10] block[11,58]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[14,32] name="font-family" name[14,25] value[27,32]
      value: String[27,32] value="foo" value[28,31]
    declarations[1]: Declaration[35,55] name="src" name[35,38] value[40,55]
      value: Function[40,55] name="url" name[40,43]
        value: String[44,54] value="bar.woff" value[45,53]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "foo";
  src: url("bar.woff");
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:foo;src:url(bar.woff)}
```

## prints {"mode":"copy"}: code

```
@font-face {
	font-family: "foo";
	src: url("bar.woff");
}
```
