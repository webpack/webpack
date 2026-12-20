## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] string[13,32|14,31] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="content" name[4,11] value[13,32]
      value: String[13,32] value="@charset 'utf-8';" value[14,31]
```

## prints {"mode":"beautify"}: code

```
a {
  content: "@charset 'utf-8';";
}

```

## prints {"mode":"minify"}: code

```
a{content:"@charset 'utf-8';"}
```

## prints {"mode":"copy"}: code

```
a { content: "@charset 'utf-8';"; }
```
