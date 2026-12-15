## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,9] right-parenthesis[9,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] delim[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="scope" name[1,6] block[11,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,10] value="("
      value: Ident[8,9] value="a"
    prelude[2]: Whitespace[10,11] value=" "
    rules: QualifiedRule[13,17] block[15,17]
      prelude[0]: Delim[13,14] value="&"
      prelude[1]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@scope (a) {
  & {
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(a){}
```

## prints {"mode":"copy"}: code

```
@scope (a) { & {} }
```
