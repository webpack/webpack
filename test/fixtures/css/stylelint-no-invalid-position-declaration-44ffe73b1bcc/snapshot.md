## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] semicolon[10,11] whitespace[11,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,18] ident[18,23] colon[23,24] whitespace[24,25] ident[25,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] whitespace[32,34] ident[34,39] colon[39,40] whitespace[40,41] ident[41,45] semicolon[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
```

## parses: errors

```
error[46,46]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
--foo: red;

a {
	color: blue;
}

color: pink;
```
