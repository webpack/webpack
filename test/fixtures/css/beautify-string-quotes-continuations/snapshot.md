## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] string[10,16|11,15] semicolon[16,17] ident[17,24] colon[24,25] string[25,32|26,31] semicolon[32,33] ident[33,40] colon[40,41] string[41,47|42,46] semicolon[47,48] ident[48,55] colon[55,56] string[56,62|57,61] right-curly-bracket[62,63] end=63
```

## parses: tree

```
length 612, sha256 f9ffa0f7b0e9f060
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="content" name[2,9] value[10,16]
      value: String[10,16] valu
…
3,40] value[41,47]
      value: String[41,47] value="ab" value[42,46]
    declarations[3]: Declaration[48,62] name="content" name[48,55] value[56,62]
      value: String[56,62] value="ab" value[57,61]
```

## prints {"mode":"beautify"}: code

```
"a {\n  content: \"a\\\nb\";\n  content: \"a\\\r\nb\";\n  content: \"a\\\rb\";\n  content: \"a\\\fb\";\n}\n"
```

## prints {"mode":"minify"}: code

```
"a{content:\"a\\\nb\";content:\"a\\\r\nb\";content:\"a\\\rb\";content:\"a\\\fb\"}"
```

## prints {"mode":"minify","source":"input.css"}: code

```
"a{content:\"a\\\nb\";content:\"a\\\r\nb\";content:\"a\\\rb\";content:\"a\\\fb\"}"
```

## prints {"mode":"copy"}: code

```
"a{content:'a\\\nb';content:'a\\\r\nb';content:'a\\\rb';content:'a\\\fb'}"
```
