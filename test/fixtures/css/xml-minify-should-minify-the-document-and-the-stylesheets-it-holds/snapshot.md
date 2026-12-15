## tokenizes: tokens

```
whitespace[0,3] delim[3,4] ident[4,7] whitespace[7,8] left-curly-bracket[8,9] whitespace[9,10] ident[10,14] colon[14,15] whitespace[15,16] hash[16,23|17,23]# semicolon[23,24] whitespace[24,25] ident[25,36] colon[36,37] whitespace[37,38] ident[38,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[3,45] block[8,45]
    prelude[0]: Delim[3,4] value="."
    prelude[1]: Ident[4,7] value="dot"
    prelude[2]: Whitespace[7,8] value=" "
    declarations[0]: Declaration[10,23] name="fill" name[10,14] value[16,23]
      value: Hash[16,23] value="ff0000" id name[17,23]
    declarations[1]: Declaration[25,42] name="user-select" name[25,36] value[38,42]
      value: Ident[38,42] value="none"
```

## prints {"mode":"beautify"}: code

```
.dot {
  fill: #ff0000;
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
.dot{fill:red;user-select:none}
```

## prints {"mode":"copy"}: code

```

		.dot { fill: #ff0000; user-select: none; }
	
```
