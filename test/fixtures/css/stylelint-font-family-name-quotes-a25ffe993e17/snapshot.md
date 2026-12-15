## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] string[11,18|12,17] comma[18,19] whitespace[19,20] ident[20,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="fonts" name[4,9] value[11,30]
      value[0]: String[11,18] value="Arial" value[12,17]
      value[1]: Comma[18,19] value=","
      value[2]: Whitespace[19,20] value=" "
      value[3]: Ident[20,30] value="sans-serif"
```

## prints {"mode":"beautify"}: code

```
a {
  fonts: "Arial", sans-serif;
}

```

## prints {"mode":"minify"}: code

```
a{fonts:"Arial",sans-serif}
```

## prints {"mode":"copy"}: code

```
a { fonts: "Arial", sans-serif; }
```
