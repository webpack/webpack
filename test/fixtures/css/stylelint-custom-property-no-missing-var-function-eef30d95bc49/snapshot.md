## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,9] ident[9,14] colon[14,15] whitespace[15,16] number[16,17]integer semicolon[17,18] whitespace[18,20] ident[20,25] colon[25,26] whitespace[26,27] number[27,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] whitespace[31,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,38] ident[38,43] colon[43,44] whitespace[44,45] ident[45,50] semicolon[50,51] whitespace[51,53] ident[53,58] colon[58,59] whitespace[59,60] ident[60,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: QualifiedRule[0,31] block[6,31]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[9,17] name="--bar" name[9,14] value[16,17]
      value: Number[16,17] value=0 integer value[16,17]
    declarations[1]: Declaration[20,28] name="--baz" name[20,25] value[27,28]
      value: Number[27,28] value=0 integer value[27,28]
  rules[1]: QualifiedRule[33,68] block[35,68]
    prelude[0]: Ident[33,34] value="a"
    prelude[1]: Whitespace[34,35] value=" "
    declarations[0]: Declaration[38,50] name="--foo" name[38,43] value[45,50]
      value: Ident[45,50] value="--bar"
    declarations[1]: Declaration[53,65] name="color" name[53,58] value[60,65]
      value: Ident[60,65] value="--baz"
```

## prints {"mode":"beautify"}: code

```
:root {
  --bar: 0;
  --baz: 0;
}

a {
  --foo: --bar;
  color: --baz;
}

```

## prints {"mode":"minify"}: code

```
:root{--bar:0;--baz:0}a{--foo:--bar;color:--baz}
```

## prints {"mode":"copy"}: code

```
:root {
	--bar: 0;
	--baz: 0;
}

a {
	--foo: --bar;
	color: --baz;
}
```
