## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,18] right-parenthesis[18,19] semicolon[19,20] whitespace[20,21] ident[21,26] colon[26,27] whitespace[27,28] function[28,32|28,31] ident[32,37] right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,19] name="width" name[4,9] value[11,19]
      value: Function[11,19] name="env" name[11,14]
        value: Ident[15,18] value="foo"
    declarations[1]: Declaration[21,38] name="width" name[21,26] value[28,38]
      value: Function[28,38] name="env" name[28,31]
        value: Ident[32,37] value="--bar"
```

## prints {"mode":"beautify"}: code

```
p {
  width: env(foo);
  width: env(--bar);
}

```

## prints {"mode":"minify"}: code

```
p{width:env(foo);width:env(--bar)}
```

## prints {"mode":"copy"}: code

```
p { width: env(foo); width: env(--bar); }
```
