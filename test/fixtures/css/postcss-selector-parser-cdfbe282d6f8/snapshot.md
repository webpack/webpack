## tokenizes: tokens

```
whitespace[0,1] hash[1,5|2,5]# comma[5,6] whitespace[6,8] ident[8,10] colon[10,11] ident[11,16] comma[16,17] whitespace[17,20] delim[20,21] ident[21,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[1,35] block[24,35]
    prelude[0]: Hash[1,5] value="one" id name[2,5]
    prelude[1]: Comma[5,6] value=","
    prelude[2]: Whitespace[6,8] value="\n\t"
    prelude[3]: Ident[8,10] value="h1"
    prelude[4]: Colon[10,11] value=":"
    prelude[5]: Ident[11,16] value="after"
    prelude[6]: Comma[16,17] value=","
    prelude[7]: Whitespace[17,20] value="\n\t\t"
    prelude[8]: Delim[20,21] value="."
    prelude[9]: Ident[21,24] value="two"
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
#one,
h1:after,
.two {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
#one,.two,h1:after{color:red}
```

## prints {"mode":"copy"}: code

```
	#one,
	h1:after,
		.two{color:red}
```
