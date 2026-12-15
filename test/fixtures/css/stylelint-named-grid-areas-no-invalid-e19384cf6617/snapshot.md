## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,24] colon[24,25] whitespace[25,26] string[26,55|27,54] whitespace[55,58] string[58,79|59,78] whitespace[79,82] string[82,111|83,110] semicolon[111,112] whitespace[112,113] right-curly-bracket[113,114] end=114
```

## parses: tree

```
Stylesheet[0,114]
  rules: QualifiedRule[0,114] block[2,114]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,111] name="grid-template-areas" name[5,24] value[26,111]
      value[0]: String[26,55] value="header header header header" value[27,54]
      value[1]: Whitespace[55,58] value="\n\t\t"
      value[2]: String[58,79] value="main main . sidebar" value[59,78]
      value[3]: Whitespace[79,82] value="\n\t\t"
      value[4]: String[82,111] value="footer footer footer header" value[83,110]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas:
    "header header header header"
    "main main . sidebar"
    "footer footer footer header";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"header header header header""main main . sidebar""footer footer footer header"}
```

## prints {"mode":"copy"}: code

```
a {
	grid-template-areas: "header header header header"
		"main main . sidebar"
		"footer footer footer header";
}
```
