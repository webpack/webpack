## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,27] colon[27,28] function[28,39|28,38] function[39,44|39,43] percentage[44,46|44,45]integer whitespace[46,47] delim[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer right-parenthesis[52,53] right-parenthesis[53,54] right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: AtRule[0,56] name="scope" name[1,6] block[14,56]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,55] block[17,55]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,54] name="transform" name[18,27] value[28,54]
        value: Function[28,54] name="translateZ" name[28,38]
          value: Function[39,53] name="calc" name[39,43]
            value[0]: Percentage[44,46] value=0 integer value[44,45]
            value[1]: Whitespace[46,47] value=" "
            value[2]: Delim[47,48] value="+"
            value[3]: Whitespace[48,49] value=" "
            value[4]: Dimension[49,52] name="px" value=1 integer name[50,52] value[49,50]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    transform: translateZ(calc(0% + 1px));
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{transform:translateZ(calc(0% + 1px))}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{transform:translateZ(calc(0% + 1px))}}
```
