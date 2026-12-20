## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,16] colon[16,17] whitespace[17,18] dimension[18,22|18,20|20,22]integer semicolon[22,23] whitespace[23,25] ident[25,37] colon[37,38] whitespace[38,39] dimension[39,43|39,41|41,43]integer semicolon[43,44] whitespace[44,46] ident[46,56] colon[56,57] whitespace[57,58] dimension[58,62|58,60|60,62]integer semicolon[62,63] whitespace[63,65] ident[65,70] colon[70,71] whitespace[71,72] ident[72,76] semicolon[76,77] whitespace[77,79] ident[79,92] colon[92,93] whitespace[93,94] dimension[94,98|94,96|96,98]integer semicolon[98,99] whitespace[99,100] right-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules: QualifiedRule[0,101] block[2,101]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[5,22] name="margin-left" name[5,16] value[18,22]
      value: Dimension[18,22] name="px" value=40 integer name[20,22] value[18,20]
    declarations[1]: Declaration[25,43] name="margin-right" name[25,37] value[39,43]
      value: Dimension[39,43] name="px" value=10 integer name[41,43] value[39,41]
    declarations[2]: Declaration[46,62] name="margin-top" name[46,56] value[58,62]
      value: Dimension[58,62] name="px" value=20 integer name[60,62] value[58,60]
    declarations[3]: Declaration[65,76] name="color" name[65,70] value[72,76]
      value: Ident[72,76] value="blue"
    declarations[4]: Declaration[79,98] name="margin-bottom" name[79,92] value[94,98]
      value: Dimension[94,98] name="px" value=30 integer name[96,98] value[94,96]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-left: 40px;
  margin-right: 10px;
  margin-top: 20px;
  color: blue;
  margin-bottom: 30px;
}

```

## prints {"mode":"minify"}: code

```
a{color:blue;margin:20px 10px 30px 40px}
```

## prints {"mode":"copy"}: code

```
a {
	margin-left: 40px;
	margin-right: 10px;
	margin-top: 20px;
	color: blue;
	margin-bottom: 30px;
}
```
