## tokenizes: tokens

```
delim[0,1] ident[1,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] whitespace[23,24] ident[24,34] colon[34,35] whitespace[35,36] function[36,40|36,39] string[40,52|41,51] right-parenthesis[52,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[10,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,9] value="class-18"
    prelude[2]: Whitespace[9,10] value=" "
    declarations[0]: Declaration[12,22] name="color" name[12,17] value[19,22]
      value: Ident[19,22] value="red"
    declarations[1]: Declaration[24,53] name="background" name[24,34] value[36,53]
      value: Function[36,53] name="url" name[36,39]
        value: String[40,52] value="image1.png" value[41,51]
```

## prints {"mode":"beautify"}: code

```
.class-18 {
  color: red;
  background: url("image1.png");
}

```

## prints {"mode":"minify"}: code

```
.class-18{color:red;background:url(image1.png)}
```

## prints {"mode":"copy"}: code

```
.class-18 { color: red; background: url('image1.png'); }
```
