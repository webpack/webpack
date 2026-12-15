## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] semicolon[24,25] colon[25,26] ident[26,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] ident[39,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: AtRule[0,24] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--h"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
  rules[1]: QualifiedRule[25,43] block[32,43]
    prelude[0]: Colon[25,26] value=":"
    prelude[1]: Ident[26,32] value="--nope"
    declarations: Declaration[33,42] name="color" name[33,38] value[39,42]
      value: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--h h1;
:--nope {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--h h1;:--nope{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:--nope{color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--h h1;:--nope{color:red}
```
