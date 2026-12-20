## tokenizes: tokens

```
delim[0,1] ident[1,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] ident[23,33] colon[33,34] whitespace[34,35] function[35,39|35,38] string[39,51|40,50] right-parenthesis[51,52] semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[9,55]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,8] value="class-9"
    prelude[2]: Whitespace[8,9] value=" "
    declarations[0]: Declaration[11,21] name="color" name[11,16] value[18,21]
      value: Ident[18,21] value="red"
    declarations[1]: Declaration[23,52] name="background" name[23,33] value[35,52]
      value: Function[35,52] name="url" name[35,38]
        value: String[39,51] value="image1.png" value[40,50]
```

## prints {"mode":"beautify"}: code

```
.class-9 {
  color: red;
  background: url("image1.png");
}

```

## prints {"mode":"minify"}: code

```
.class-9{color:red;background:url(image1.png)}
```

## prints {"mode":"copy"}: code

```
.class-9 { color: red; background: url('image1.png'); }
```
