## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,21] whitespace[21,22] ident[22,24] semicolon[24,25] ident[25,26] colon[26,27] ident[27,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] ident[37,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: AtRule[0,24] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,21] value="--h"
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: Ident[22,24] value="h1"
  rules[1]: QualifiedRule[25,41] block[30,41]
    prelude[0]: Ident[25,26] value="x"
    prelude[1]: Colon[26,27] value=":"
    prelude[2]: Ident[27,30] value="--h"
    declarations: Declaration[31,40] name="color" name[31,36] value[37,40]
      value: Ident[37,40] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--h h1;
x:--h {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@custom-selector :--h h1;x:--h{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customSelectors":true}}: code

```
x:is(h1){color:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--h h1;x:--h{color:red}
```
