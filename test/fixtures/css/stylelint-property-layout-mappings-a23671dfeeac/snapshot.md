## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,36] comma[36,37] whitespace[37,38] ident[38,43] semicolon[43,44] whitespace[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[2,46]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,43] name="transition-property" name[4,23] value[25,43]
      value[0]: Ident[25,36] value="margin-left"
      value[1]: Comma[36,37] value=","
      value[2]: Whitespace[37,38] value=" "
      value[3]: Ident[38,43] value="width"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-property: margin-left, width;
}

```

## prints {"mode":"minify"}: code

```
a{transition-property:margin-left,width}
```

## prints {"mode":"copy"}: code

```
a { transition-property: margin-left, width; }
```
