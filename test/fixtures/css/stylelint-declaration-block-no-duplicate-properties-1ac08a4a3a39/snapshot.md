## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] right-parenthesis[20,21] semicolon[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] function[30,34|30,33] ident[34,37] right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,21] name="width" name[4,9] value[11,21]
      value: Function[11,21] name="env" name[11,14]
        value: Ident[15,20] value="--foo"
    declarations[1]: Declaration[23,38] name="width" name[23,28] value[30,38]
      value: Function[30,38] name="env" name[30,33]
        value: Ident[34,37] value="bar"
```

## prints {"mode":"beautify"}: code

```
p {
  width: env(--foo);
  width: env(bar);
}

```

## prints {"mode":"minify"}: code

```
p{width:env(--foo);width:env(bar)}
```

## prints {"mode":"copy"}: code

```
p { width: env(--foo); width: env(bar); }
```
