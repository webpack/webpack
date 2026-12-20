## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] function[23,27|23,26] ident[27,30] right-parenthesis[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="scope" name[1,6] block[13,33]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,32] block[16,32]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,31] name="color" name[17,22] value[23,31]
        value: Function[23,31] name="var" name[23,26]
          value: Ident[27,30] value="--b"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{color:var(--b)}}
```
