## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,12] colon[12,13] function[13,17|13,16] ident[17,20] right-parenthesis[20,21] semicolon[21,22] ident[22,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,21] name="grid-area" name[3,12] value[13,21]
      value: Function[13,21] name="var" name[13,16]
        value: Ident[17,20] value="--a"
    declarations[1]: Declaration[22,38] name="grid-row-start" name[22,36] value[37,38]
      value: Number[37,38] value=1 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-area: var(--a);
  grid-row-start: 1;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-area:var(--a);grid-row-start:1}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{grid-area:var(--a);grid-row-start:1}
```

## prints {"mode":"copy"}: code

```
.a{grid-area:var(--a);grid-row-start:1}
```
