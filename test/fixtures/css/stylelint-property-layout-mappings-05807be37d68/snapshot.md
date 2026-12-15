## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] ident[25,44] comma[44,45] whitespace[45,46] ident[46,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[2,60]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,57] name="transition-property" name[4,23] value[25,57]
      value[0]: Ident[25,44] value="margin-inline-start"
      value[1]: Comma[44,45] value=","
      value[2]: Whitespace[45,46] value=" "
      value[3]: Ident[46,57] value="inline-size"
```

## prints {"mode":"beautify"}: code

```
a {
  transition-property: margin-inline-start, inline-size;
}

```

## prints {"mode":"minify"}: code

```
a{transition-property:margin-inline-start,inline-size}
```

## prints {"mode":"copy"}: code

```
a { transition-property: margin-inline-start, inline-size; }
```
