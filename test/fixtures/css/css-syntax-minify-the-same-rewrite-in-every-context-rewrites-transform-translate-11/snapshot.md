## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,26] colon[26,27] function[27,37|27,36] dimension[37,40|37,38|38,40]integer comma[40,41] dimension[41,45|41,43|43,45]integer right-parenthesis[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="scope" name[1,6] block[13,48]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,47] block[16,47]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,46] name="transform" name[17,26] value[27,46]
        value: Function[27,46] name="translate" name[27,36]
          value[0]: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
          value[1]: Comma[40,41] value=","
          value[2]: Dimension[41,45] name="vw" value=-2 integer name[43,45] value[41,43]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    transform: translate(1px, -2vw);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{transform:translate(1px,-2vw)}}
```
