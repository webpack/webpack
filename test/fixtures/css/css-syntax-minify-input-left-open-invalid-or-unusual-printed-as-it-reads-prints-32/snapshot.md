## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] delim[18,19] left-curly-bracket[19,20] ident[20,22] right-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] ident[27,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="scope" name[1,6] block[11,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,11] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,10] value="x"
    rules[0]: QualifiedRule[12,18] block[13,18]
      prelude: Ident[12,13] value="a"
      declarations: Declaration[14,17] name="b" name[14,15] value[16,17]
        value: Ident[16,17] value="c"
    rules[1]: QualifiedRule[18,23] block[19,23]
      prelude: Delim[18,19] value="$"
    rules[2]: QualifiedRule[23,29] block[24,29]
      prelude: Ident[23,24] value="a"
      declarations: Declaration[25,28] name="b" name[25,26] value[27,28]
        value: Ident[27,28] value="c"
```

## parses: errors

```
warning[22,23]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
@scope (.x) {
  a {
    b: c;
  }
  $ {
    ne;
  }
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.x){${ne}a{b:c}}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
@scope(.x){${ne}a{b:c}}
```

## prints {"mode":"copy"}: code

```
@scope (.x){a{b:c}${ne}a{b:c}}
```
