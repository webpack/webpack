## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] ident[8,18] colon[18,19] whitespace[19,20] ident[20,27] whitespace[27,28] dimension[28,30|28,29|29,30]integer semicolon[30,31] whitespace[31,33] ident[33,52] colon[52,53] whitespace[53,54] ident[54,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] whitespace[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,71] block[5,71]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[8,30] name="transition" name[8,18] value[20,30]
      value[0]: Ident[20,27] value="opacity"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,30] name="s" value=1 integer name[29,30] value[28,29]
    declarations[1]: Declaration[33,68] name="transition-behavior" name[33,52] value[54,68]
      value: Ident[54,68] value="allow-discrete"
```

## prints {"mode":"beautify"}: code

```
.foo {
  transition: opacity 1s;
  transition-behavior: allow-discrete;
}

```

## prints {"mode":"minify"}: code

```
.foo{transition:opacity 1s allow-discrete}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 110","safari 16"]}}: code

```
.foo{transition:opacity 1s;transition-behavior:allow-discrete}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
.foo{transition:opacity 1s allow-discrete}
```

## prints {"mode":"copy"}: code

```
.foo {
	transition: opacity 1s;
	transition-behavior: allow-discrete;
}

```
