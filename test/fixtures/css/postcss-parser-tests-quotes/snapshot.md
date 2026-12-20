## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,16] ident[16,23] colon[23,24] whitespace[24,25] string[25,37|26,36] semicolon[37,38] whitespace[38,43] ident[43,50] colon[50,51] whitespace[51,52] string[52,59|53,58] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] whitespace[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,62] block[10,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations[0]: Declaration[16,37] name="content" name[16,23] value[25,37]
      value: String[25,37] value=";'@ /**/\"" value[26,36]
    declarations[1]: Declaration[43,59] name="content" name[43,50] value[52,59]
      value: String[52,59] value="'\"\\" value[53,58]
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: ";'@ /**/\"";
  content: "'\"\\";
}

```

## prints {"mode":"minify"}: code

```
a:before{content:";'@ /**/\"";content:'\'"\\'}
```

## prints {"mode":"copy"}: code

```
a::before {
    content: ";'@ /**/\"";
    content: '\'"\\';
}

```
