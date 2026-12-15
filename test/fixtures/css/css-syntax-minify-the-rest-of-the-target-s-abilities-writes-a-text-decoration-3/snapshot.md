## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] ident[18,27] whitespace[27,28] ident[28,33] whitespace[33,34] function[34,44|34,43] ident[44,46] whitespace[46,47] ident[47,52] comma[52,53] ident[53,56] comma[56,57] ident[57,61] right-parenthesis[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,62] name="text-decoration" name[2,17] value[18,62]
      value[0]: Ident[18,27] value="underline"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Ident[28,33] value="solid"
      value[3]: Whitespace[33,34] value=" "
      value[4]: Function[34,62] name="color-mix" name[34,43]
        value[0]: Ident[44,46] value="in"
        value[1]: Whitespace[46,47] value=" "
        value[2]: Ident[47,52] value="oklch"
        value[3]: Comma[52,53] value=","
        value[4]: Ident[53,56] value="red"
        value[5]: Comma[56,57] value=","
        value[6]: Ident[57,61] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration: underline solid color-mix(in oklch, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration:underline solid color-mix(in oklch,red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a{text-decoration:underline;text-decoration-style:solid;text-decoration-color:#ba00c2;text-decoration-color:color-mix(in oklch,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{text-decoration:underline solid color-mix(in oklch,red,blue)}
```
