## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,26] colon[26,27] function[27,37|27,36] dimension[37,41|37,38|38,41]integer right-parenthesis[41,42] right-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="scope" name[1,6] block[13,44]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,43] block[16,43]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,42] name="transform" name[17,26] value[27,42]
        value: Function[27,42] name="translate" name[27,36]
          value: Dimension[37,41] name="rem" value=1 integer name[38,41] value[37,38]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    transform: translate(1rem);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{transform:translate(1rem)}}
```
