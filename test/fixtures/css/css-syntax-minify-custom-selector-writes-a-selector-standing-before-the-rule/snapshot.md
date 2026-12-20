## tokenizes: tokens

```
colon[0,1] ident[1,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] at-keyword[15,31|16,31] whitespace[31,32] colon[32,33] ident[33,36] whitespace[36,37] ident[37,39] semicolon[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: QualifiedRule[0,15] block[4,15]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,4] value="--h"
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
  rules[1]: AtRule[15,39] name="custom-selector" name[16,31]
    prelude[0]: Whitespace[31,32] value=" "
    prelude[1]: Colon[32,33] value=":"
    prelude[2]: Ident[33,36] value="--h"
    prelude[3]: Whitespace[36,37] value=" "
    prelude[4]: Ident[37,39] value="h1"
```

## prints {"mode":"beautify"}: code

```
:--h {
  color: red;
}
@custom-selector :--h h1;

```

## prints {"mode":"minify"}: code

```
:--h{color:red}@custom-selector :--h h1;
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
:is(h1){color:red}
```

## prints {"mode":"copy"}: code

```
:--h{color:red}@custom-selector :--h h1;
```
