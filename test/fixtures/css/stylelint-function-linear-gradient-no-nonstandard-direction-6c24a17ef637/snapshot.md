## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] whitespace[35,37] ident[37,39] whitespace[39,40] ident[40,44] whitespace[44,45] ident[45,48] comma[48,49] whitespace[49,52] hash[52,56|53,56]# comma[56,57] whitespace[57,58] hash[58,62|59,62] right-parenthesis[62,63] semicolon[63,64] whitespace[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[0,66] block[5,66]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,63] name="background" name[7,17] value[19,63]
      value: Function[19,63] name="linear-gradient" name[19,34]
        value[0]: Whitespace[35,37] value="\n\t"
        value[1]: Ident[37,39] value="to"
        value[2]: Whitespace[39,40] value=" "
        value[3]: Ident[40,44] value="left"
        value[4]: Whitespace[44,45] value=" "
        value[5]: Ident[45,48] value="top"
        value[6]: Comma[48,49] value=","
        value[7]: Whitespace[49,52] value=" \n\t"
        value[8]: Hash[52,56] value="fff" id name[53,56]
        value[9]: Comma[56,57] value=","
        value[10]: Whitespace[57,58] value=" "
        value[11]: Hash[58,62] value="000" name[59,62]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(to left top, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(to left top,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient(
	to left top, 
	#fff, #000); }
```
