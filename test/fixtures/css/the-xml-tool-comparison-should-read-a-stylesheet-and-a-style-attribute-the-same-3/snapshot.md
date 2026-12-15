## tokenizes: tokens

```
whitespace[0,2] delim[2,3] ident[3,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,11] ident[11,15] colon[15,16] whitespace[16,17] hash[17,24|18,24]# semicolon[24,25] whitespace[25,27] right-curly-bracket[27,28] whitespace[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[2,28] block[7,28]
    prelude[0]: Delim[2,3] value="."
    prelude[1]: Ident[3,6] value="dot"
    prelude[2]: Whitespace[6,7] value=" "
    declarations: Declaration[11,24] name="fill" name[11,15] value[17,24]
      value: Hash[17,24] value="ff0000" id name[18,24]
```

## prints {"mode":"beautify"}: code

```
.dot {
  fill: #ff0000;
}

```

## prints {"mode":"minify"}: code

```
.dot{fill:red}
```

## prints {"mode":"copy"}: code

```

	.dot {
		fill: #ff0000;
	}

```
