## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,16] semicolon[16,17] ident[17,27] colon[27,28] function[28,44|28,43] ident[44,46] whitespace[46,47] ident[47,52] comma[52,53] ident[53,56] comma[56,57] ident[57,61] right-parenthesis[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="background" name[2,12] value[13,16]
      value: Ident[13,16] value="red"
    declarations[1]: Declaration[17,62] name="background" name[17,27] value[28,62]
      value: Function[28,62] name="linear-gradient" name[28,43]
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
  background: red;
  background: linear-gradient(in oklch, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:red;background:linear-gradient(in oklch,red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{background:red;background:linear-gradient(in oklch,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:red;background:linear-gradient(in oklch,red,blue)}
```
