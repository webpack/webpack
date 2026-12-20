## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,24] colon[24,25] function[25,29|25,28] ident[29,48] right-parenthesis[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="scope" name[1,6] block[13,51]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,50] block[16,50]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,49] name="padding" name[17,24] value[25,49]
        value: Function[25,49] name="env" name[25,28]
          value: Ident[29,48] value="safe-area-inset-top"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    padding: env(safe-area-inset-top);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{padding:env(safe-area-inset-top)}}
```

## prints {"mode":"copy"}: code

```
@scope(.card){.a{padding:env(safe-area-inset-top)}}
```
