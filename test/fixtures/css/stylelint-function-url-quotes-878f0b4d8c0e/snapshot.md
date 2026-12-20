## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,20|16,19] string[20,36|21,35] right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="background" name[4,14] value[16,37]
      value: Function[16,37] name="url" name[16,19]
        value: String[20,36] value="image file.png" value[21,35]
```

## prints {"mode":"beautify"}: code

```
a {
  background: url("image file.png");
}

```

## prints {"mode":"minify"}: code

```
a{background:url(image\ file.png)}
```

## prints {"mode":"copy"}: code

```
a { background: url("image file.png"); }
```
