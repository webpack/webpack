## tokenizes: tokens

```
ident[0,2] colon[2,3] function[3,7|3,6] whitespace[7,9] delim[9,10] ident[10,13] comma[13,14] whitespace[14,16] delim[16,17] ident[17,20] whitespace[20,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Colon[2,3] value=":"
    prelude[2]: Function[3,22] name="not" name[3,6]
      value[0]: Whitespace[7,9] value="\n\t"
      value[1]: Delim[9,10] value="."
      value[2]: Ident[10,13] value="one"
      value[3]: Comma[13,14] value=","
      value[4]: Whitespace[14,16] value="\n\t"
      value[5]: Delim[16,17] value="."
      value[6]: Ident[17,20] value="two"
      value[7]: Whitespace[20,21] value="\n"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
h1:not(.one, .two) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
h1:not(.one,.two){color:red}
```

## prints {"mode":"copy"}: code

```
h1:not(
	.one,
	.two
){color:red}
```
