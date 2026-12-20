## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="color" name[4,9] value[11,35]
      value: Ident[11,35] value="-moz-NativeHyperlinkText"
```

## prints {"mode":"beautify"}: code

```
a {
  color: -moz-nativehyperlinktext;
}

```

## prints {"mode":"minify"}: code

```
a{color:-moz-nativehyperlinktext}
```

## prints {"mode":"copy"}: code

```
a { color: -moz-NativeHyperlinkText; }
```
