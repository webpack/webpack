## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] semicolon[24,25] colon[25,26] ident[26,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] ident[36,39] right-curly-bracket[39,40] at-keyword[40,56|41,56] whitespace[56,57] colon[57,58] ident[58,61] whitespace[61,62] ident[62,64] semicolon[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: AtRule[0,24] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--h"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
  rules[1]: QualifiedRule[25,40] block[29,40]
    prelude[0]: Colon[25,26] value=":"
    prelude[1]: Ident[26,29] value="--h"
    declarations: Declaration[30,39] name="color" name[30,35] value[36,39]
      value: Ident[36,39] value="red"
  rules[2]: AtRule[40,64] name="custom-selector" name[41,56]
    prelude[0]: Whitespace[56,57] value=" "
    prelude[1]: Colon[57,58] value=":"
    prelude[2]: Ident[58,61] value="--h"
    prelude[3]: Whitespace[61,62] value=" "
    prelude[4]: Ident[62,64] value="h2"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--h h1;
:--h {
  color: red;
}
@custom-selector :--h h2;

```

## prints {"mode":"minify"}: code

```
@custom-selector :--h h1;:--h{color:red}@custom-selector :--h h2;
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:is(h2){color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--h h1;:--h{color:red}@custom-selector :--h h2;
```
