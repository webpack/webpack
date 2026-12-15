## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] comma[24,25] ident[25,27] semicolon[27,28] colon[28,29] ident[29,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: AtRule[0,27] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--h"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
    prelude[5]: Comma[24,25] value=","
    prelude[6]: Ident[25,27] value="h2"
  rules[1]: QualifiedRule[28,43] block[32,43]
    prelude[0]: Colon[28,29] value=":"
    prelude[1]: Ident[29,32] value="--h"
    declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--h h1, h2;
:--h {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--h h1,h2;:--h{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:is(h1,h2){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@custom-selector :--h h1,h2;:--h{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]},"transforms":{"customSelectors":true}}: code

```
@custom-selector :--h h1,h2;:--h{color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--h h1,h2;:--h{color:red}
```
