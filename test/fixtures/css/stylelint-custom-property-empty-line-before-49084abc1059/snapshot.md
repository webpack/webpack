## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,4] at-keyword[4,12|5,12] whitespace[12,13] delim[13,14] ident[14,19] semicolon[19,20] whitespace[20,24] ident[24,37] colon[37,38] whitespace[38,39] ident[39,44] semicolon[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    rules: AtRule[4,19] name="extends" name[5,12]
      prelude[0]: Whitespace[12,13] value=" "
      prelude[1]: Delim[13,14] value="."
      prelude[2]: Ident[14,19] value="class"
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
"a{\n @extends .class;\n\r\n --custom-prop: value;}"
```
