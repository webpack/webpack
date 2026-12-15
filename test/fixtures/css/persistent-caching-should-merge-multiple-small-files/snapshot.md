## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,10] ident[10,15] colon[15,16] whitespace[16,17] ident[17,20] semicolon[20,21] whitespace[21,23] ident[23,33] colon[33,34] whitespace[34,35] function[35,39|35,38] string[39,50|40,49] right-parenthesis[50,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[7,54]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="class"
    prelude[2]: Whitespace[6,7] value=" "
    declarations[0]: Declaration[10,20] name="color" name[10,15] value[17,20]
      value: Ident[17,20] value="red"
    declarations[1]: Declaration[23,51] name="background" name[23,33] value[35,51]
      value: Function[35,51] name="url" name[35,38]
        value: String[39,50] value="image.png" value[40,49]
```

## prints {"mode":"beautify"}: code

```
.class {
  color: red;
  background: url("image.png");
}

```

## prints {"mode":"minify"}: code

```
.class{color:red;background:url(image.png)}
```

## prints {"mode":"copy"}: code

```
.class {
	color: red;
	background: url('image.png');
}
```
