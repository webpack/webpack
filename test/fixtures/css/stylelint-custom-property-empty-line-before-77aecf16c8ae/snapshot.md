## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] at-keyword[5,13|6,13] whitespace[13,14] delim[14,15] ident[15,20] semicolon[20,21] whitespace[21,24] ident[24,37] colon[37,38] whitespace[38,39] ident[39,44] semicolon[44,45] whitespace[45,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    rules: AtRule[5,20] name="extends" name[6,13]
      prelude[0]: Whitespace[13,14] value=" "
      prelude[1]: Delim[14,15] value="."
      prelude[2]: Ident[15,20] value="class"
    declarations: Declaration[24,44] name="--custom-prop" name[24,37] value[39,44]
      value: Ident[39,44] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  @extends .class;
  --custom-prop: value;
}

```

## prints {"mode":"minify"}: code

```
a{@extends .class;--custom-prop:value}
```

## prints {"mode":"copy"}: code

```
"a{\r\n @extends .class;\r\n --custom-prop: value;\r\n}"
```
