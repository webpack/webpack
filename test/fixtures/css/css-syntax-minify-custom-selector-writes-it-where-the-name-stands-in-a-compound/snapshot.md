## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] comma[24,25] ident[25,27] semicolon[27,28] delim[28,29] ident[29,30] colon[30,31] ident[31,34] whitespace[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: AtRule[0,27] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--h"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
    prelude[5]: Comma[24,25] value=","
    prelude[6]: Ident[25,27] value="h2"
  rules[1]: QualifiedRule[28,48] block[37,48]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,30] value="x"
    prelude[2]: Colon[30,31] value=":"
    prelude[3]: Ident[31,34] value="--h"
    prelude[4]: Whitespace[34,35] value=" "
    prelude[5]: Delim[35,36] value="."
    prelude[6]: Ident[36,37] value="y"
    declarations: Declaration[38,47] name="color" name[38,43] value[44,47]
      value: Ident[44,47] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--h h1, h2;
.x:--h .y {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--h h1,h2;.x:--h .y{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
.x:is(h1,h2) .y{color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--h h1,h2;.x:--h .y{color:red}
```
