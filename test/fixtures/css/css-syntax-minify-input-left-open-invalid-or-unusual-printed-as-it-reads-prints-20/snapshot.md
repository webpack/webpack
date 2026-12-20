## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,19] colon[19,20] ident[20,31] whitespace[31,32] dimension[32,37|32,35|35,37]integer right-curly-bracket[37,38] at-keyword[38,45|39,45] whitespace[45,46] url[46,56|50,55] semicolon[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: AtRule[0,38] name="layer" name[1,6] block[8,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    declarations: Declaration[9,37] name="transition" name[9,19] value[20,37]
      value[0]: Ident[20,31] value="all-webkit-"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Dimension[32,37] name="ms" value=500 integer name[35,37] value[32,35]
  rules[1]: AtRule[38,56] name="import" name[39,45]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: Url[46,56] value="x.css" value[50,55]
```

## parses: errors

```
warning[57,58]:unexpected-right-curly-bracket error[58,58]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
@layer x {
  transition: all-webkit- 500ms;
}
@import url(x.css);

```

## prints {"mode":"minify"}: code

```
@layer x{transition:all-webkit-.5s}@import url(x.css);
```

## prints {"environment":{"browsers":["opera 12"]},"mergeDistantRules":true,"mode":"minify"}: code

```
@layer x{-o-transition:all-webkit-.5s;transition:all-webkit-.5s}@import url(x.css);
```

## prints {"mode":"copy"}: code

```
@layer x{transition:all-webkit- 500ms}@import url(x.css);}
```
