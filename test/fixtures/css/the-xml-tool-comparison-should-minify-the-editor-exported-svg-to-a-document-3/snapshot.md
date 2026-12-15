## tokenizes: tokens

```
whitespace[0,3] delim[3,4] ident[4,7] left-curly-bracket[7,8] delim[8,9] ident[9,12] semicolon[12,13] right-curly-bracket[13,14] whitespace[14,16] delim[16,17] ident[17,20] left-curly-bracket[20,21] ident[21,32] colon[32,33] string[33,44|34,43] semicolon[44,45] whitespace[45,46] ident[46,55] colon[55,56] dimension[56,60|56,58|58,60]integer semicolon[60,61] right-curly-bracket[61,62] whitespace[62,64] ident[64,68] whitespace[68,69] delim[69,70] whitespace[70,71] ident[71,76] whitespace[76,77] left-curly-bracket[77,78] whitespace[78,79] ident[79,83] colon[83,84] whitespace[84,85] hash[85,89|86,89] whitespace[89,90] right-curly-bracket[90,91] whitespace[91,93] end=93
```

## parses: tree

```
Stylesheet[0,93]
  rules[0]: QualifiedRule[3,14] block[7,14]
    prelude[0]: Delim[3,4] value="."
    prelude[1]: Ident[4,7] value="st0"
  rules[1]: QualifiedRule[16,62] block[20,62]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,20] value="st1"
    declarations[0]: Declaration[21,44] name="font-family" name[21,32] value[33,44]
      value: String[33,44] value="Helvetica" value[34,43]
    declarations[1]: Declaration[46,60] name="font-size" name[46,55] value[56,60]
      value: Dimension[56,60] name="px" value=12 integer name[58,60] value[56,58]
  rules[2]: QualifiedRule[64,91] block[77,91]
    prelude[0]: Ident[64,68] value="text"
    prelude[1]: Whitespace[68,69] value=" "
    prelude[2]: Delim[69,70] value=">"
    prelude[3]: Whitespace[70,71] value=" "
    prelude[4]: Ident[71,76] value="tspan"
    prelude[5]: Whitespace[76,77] value=" "
    declarations: Declaration[79,90] name="fill" name[79,83] value[85,89]
      value: Hash[85,89] value="333" name[86,89]
```

## parses: errors

```
warning[12,13]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
.st0 {
  &st0;
}
.st1 {
  font-family: "Helvetica";
  font-size: 12px;
}
text > tspan {
  fill: #333;
}

```

## prints {"mode":"minify"}: code

```
.st0{&st0}.st1{font-family:Helvetica;font-size:12px}text>tspan{fill:#333}
```

## prints {"mode":"copy"}: code

```


	.st0{&st0;}
	.st1{font-family:'Helvetica'; font-size:12px;}
	text > tspan { fill: #333 }


```
