## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,24] colon[24,25] whitespace[25,28] comment[28,36|30,34|28,30]/* whitespace[36,37] string[37,48|38,47] whitespace[48,51] string[51,62|52,61] whitespace[62,63] comment[63,76|65,74|63,65]/* whitespace[76,79] string[79,90|80,89] whitespace[90,91] comment[91,99|93,97|91,93]/* semicolon[99,100] whitespace[100,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules: QualifiedRule[0,102] block[2,102]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,99] name="grid-template-areas" name[5,24] value[37,90]
      value[0]: String[37,48] value="head head" value[38,47]
      value[1]: Whitespace[48,51] value="\n\t\t"
      value[2]: String[51,62] value="nav  main" value[52,61]
      value[3]: Whitespace[62,63] value=" "
      value[4]: Whitespace[76,79] value="\n\t\t"
      value[5]: String[79,90] value="nav  foot" value[80,89]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas:
		/* "" */ "head head" "nav  main" /* "a b c" */ "nav  foot" /* "" */;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"head head""nav main""nav foot"}
```

## prints {"mode":"copy"}: code

```
a {
	grid-template-areas:
		/* "" */ "head head"
		"nav  main" /* "a b c" */
		"nav  foot" /* "" */;
}
```
