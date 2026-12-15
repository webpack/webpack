## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,36|18,35] comma[36,37] whitespace[37,38] ident[38,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="font-family" name[4,15] value[17,43]
      value[0]: String[17,36] value="Apple Color Emoji" value[18,35]
      value[1]: Comma[36,37] value=","
      value[2]: Whitespace[37,38] value=" "
      value[3]: Ident[38,43] value="emoji"
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "Apple Color Emoji", emoji;
}

```

## prints {"mode":"minify"}: code

```
a{font-family:Apple Color Emoji,emoji}
```

## prints {"mode":"copy"}: code

```
a { font-family: "Apple Color Emoji", emoji; }
```
