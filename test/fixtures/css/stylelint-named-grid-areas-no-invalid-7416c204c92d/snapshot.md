## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,24] colon[24,25] whitespace[25,26] string[26,37|27,36] whitespace[37,40] string[40,51|41,50] whitespace[51,54] string[54,65|55,64] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,65] name="grid-template-areas" name[5,24] value[26,65]
      value[0]: String[26,37] value="head head" value[27,36]
      value[1]: Whitespace[37,40] value="\n\t\t"
      value[2]: String[40,51] value="nav  main" value[41,50]
      value[3]: Whitespace[51,54] value="\n\t\t"
      value[4]: String[54,65] value="nav  foot" value[55,64]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas:
    "head head"
    "nav  main"
    "nav  foot";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"head head""nav main""nav foot"}
```

## prints {"mode":"copy"}: code

```
a {
	grid-template-areas: "head head"
		"nav  main"
		"nav  foot";
}
```
