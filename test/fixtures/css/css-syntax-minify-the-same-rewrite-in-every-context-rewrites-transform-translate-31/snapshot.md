## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,27] colon[27,28] function[28,39|28,38] function[39,44|39,43] dimension[44,48|44,45|45,48]integer whitespace[48,49] delim[49,50] whitespace[50,51] percentage[51,53|51,52]integer right-parenthesis[53,54] right-parenthesis[54,55] right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="scope" name[1,6] block[14,57]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,56] block[17,56]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,55] name="transform" name[18,27] value[28,55]
        value: Function[28,55] name="translateX" name[28,38]
          value: Function[39,54] name="calc" name[39,43]
            value[0]: Dimension[44,48] name="rem" value=1 integer name[45,48] value[44,45]
            value[1]: Whitespace[48,49] value=" "
            value[2]: Delim[49,50] value="-"
            value[3]: Whitespace[50,51] value=" "
            value[4]: Percentage[51,53] value=0 integer value[51,52]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    transform: translateX(calc(1rem - 0%));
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
@scope (.card){.a{transform:translateX(calc(1rem - 0%))}}
```
