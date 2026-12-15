## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] ident[16,23] whitespace[23,24] function[24,28|24,27] ident[28,31] right-parenthesis[31,32] whitespace[32,33] function[33,37|33,36] ident[37,40] right-parenthesis[40,41] whitespace[41,42] ident[42,50] whitespace[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,51] name="transition" name[4,14] value[16,50]
      value[0]: Ident[16,23] value="opacity"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Function[24,32] name="var" name[24,27]
        value: Ident[28,31] value="--x"
      value[3]: Whitespace[32,33] value=" "
      value[4]: Function[33,41] name="var" name[33,36]
        value: Ident[37,40] value="--y"
      value[5]: Whitespace[41,42] value=" "
      value[6]: Ident[42,50] value="ease-out"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity var(--x) var(--y) ease-out;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity var(--x)var(--y)ease-out}
```

## prints {"mode":"copy"}: code

```
a { transition: opacity var(--x) var(--y) ease-out }
```
