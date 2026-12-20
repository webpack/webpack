## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] function[24,28|24,27] ident[28,31] right-parenthesis[31,32] semicolon[32,33] ident[33,38] colon[38,39] function[39,43|39,42] ident[43,46] right-parenthesis[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="scope" name[1,6] block[14,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,48] block[17,48]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,32] name="color" name[18,23] value[24,32]
        value: Function[24,32] name="var" name[24,27]
          value: Ident[28,31] value="--a"
      declarations[1]: Declaration[33,47] name="color" name[33,38] value[39,47]
        value: Function[39,47] name="var" name[39,42]
          value: Ident[43,46] value="--b"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{color:var(--a);color:var(--b)}}
```
