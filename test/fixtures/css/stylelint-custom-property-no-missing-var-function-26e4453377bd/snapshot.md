## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] at-keyword[19,28|20,28] whitespace[28,29] ident[29,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,44] ident[44,49] colon[49,50] whitespace[50,51] ident[51,56] semicolon[56,57] whitespace[57,59] ident[59,64] colon[64,65] whitespace[65,66] ident[66,71] semicolon[71,72] whitespace[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules[0]: AtRule[0,18] name="property" name[1,9] block[16,18]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--bar"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: AtRule[19,37] name="property" name[20,28] block[35,37]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Ident[29,34] value="--baz"
    prelude[2]: Whitespace[34,35] value=" "
  rules[2]: QualifiedRule[39,74] block[41,74]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Whitespace[40,41] value=" "
    declarations[0]: Declaration[44,56] name="--foo" name[44,49] value[51,56]
      value: Ident[51,56] value="--bar"
    declarations[1]: Declaration[59,71] name="color" name[59,64] value[66,71]
      value: Ident[66,71] value="--baz"
```

## prints {"mode":"beautify"}: code

```
@property --bar {
}
@property --baz {
}

a {
  --foo: --bar;
  color: --baz;
}

```

## prints {"mode":"minify"}: code

```
@property --bar{}@property --baz{}a{--foo:--bar;color:--baz}
```

## prints {"mode":"copy"}: code

```
@property --bar {}
@property --baz {}

a {
	--foo: --bar;
	color: --baz;
}
```
