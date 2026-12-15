## tokenizes: tokens

```
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,29] whitespace[29,30] delim[30,31] ident[31,46] semicolon[46,47] whitespace[47,49] colon[49,50] ident[50,61] whitespace[61,62] left-curly-bracket[62,63] whitespace[63,66] ident[66,73] colon[73,74] whitespace[74,75] ident[75,78] semicolon[78,79] whitespace[79,80] right-curly-bracket[80,81] whitespace[81,82] end=82
```

## parses: tree

```
Stylesheet[0,82]
  rules[0]: AtRule[0,46] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,29] value="--camelCase"
    prelude[3]: Whitespace[29,30] value=" "
    prelude[4]: Delim[30,31] value="."
    prelude[5]: Ident[31,46] value="my-css-selector"
  rules[1]: QualifiedRule[49,81] block[62,81]
    prelude[0]: Colon[49,50] value=":"
    prelude[1]: Ident[50,61] value="--camelCase"
    prelude[2]: Whitespace[61,62] value=" "
    declarations: Declaration[66,78] name="content" name[66,73] value[75,78]
      value: Ident[75,78] value="red"
```

## prints {"mode":"beautify"}: code

```
@custom-selector :--camelCase .my-css-selector;
:--camelCase {
  content: red;
}
```

## prints {"mode":"minify"}: code

```
@custom-selector :--camelCase .my-css-selector;:--camelcase{content:red}
```

## prints {"mode":"copy"}: code

```
@custom-selector :--camelCase .my-css-selector;

:--camelCase {
  content: red;
}

```
