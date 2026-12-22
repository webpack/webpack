## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,23|14,22] number[23,25]number whitespace[25,26] number[26,28]number whitespace[28,29] number[29,31]integer right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,32] name="background" name[3,13] value[14,32]
      value: Function[14,32] name="x oklch" name[14,22]
        value[0]: Number[23,25] value=0.5 value[23,25]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Number[26,28] value=0.1 value[26,28]
        value[3]: Whitespace[28,29] value=" "
        value[4]: Number[29,31] value=20 integer value[29,31]
```

## prints {"mode":"beautify"}: code

```
.a {
  background: x\ oklch(0.5 0.1 20);
}

```

## prints {"mode":"minify"}: code

```
.a{background:x\ oklch(.5 .1 20)}
```

## prints {"mode":"copy"}: code

```
.a{background:x\ oklch(.5 .1 20)}
```

## prints {"mode":"minify","environment":{"browsers":["ie 11"]}}: code

```
.a{background:x\ oklch(.5 .1 20)}
```
