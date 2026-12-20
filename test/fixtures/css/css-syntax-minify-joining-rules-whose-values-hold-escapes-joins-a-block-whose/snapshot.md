## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,11] colon[11,12] ident[12,20] right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,31] colon[31,32] ident[32,37] semicolon[37,38] ident[38,45] colon[45,46] warning[48,49]:newline-in-string bad-string[46,48|47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,20] name="position" name[3,11] value[12,20]
      value: Ident[12,20] value="relative"
  rules[1]: QualifiedRule[21,50] block[23,50]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="a"
    declarations[0]: Declaration[24,37] name="display" name[24,31] value[32,37]
      value: Ident[32,37] value="block"
    declarations[1]: Declaration[38,49] name="content" name[38,45] value[46,48]
      value: BadString[46,48] value="\"x" value[47,48]
```

## parses: errors

```
warning[48,49]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
.a {
  position: relative;
}
.a {
  display: block;
  content: "x
;
}

```

## prints {"mode":"minify"}: code

```
.a{content:"x
;display:block;position:relative}
```

## prints {"mode":"copy"}: code

```
.a{position:relative}.a{display:block;content:"x
}
```
