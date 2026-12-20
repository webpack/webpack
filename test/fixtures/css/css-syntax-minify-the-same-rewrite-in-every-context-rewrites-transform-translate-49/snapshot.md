## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] delim[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,26] colon[26,27] function[27,38|27,37] function[38,43|38,42] percentage[43,45|43,44]integer whitespace[45,46] delim[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer right-parenthesis[51,52] right-parenthesis[52,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="scope" name[1,6] block[13,55]
    prelude: SimpleBlock[6,13] value="("
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,12] value="card"
    rules: QualifiedRule[14,54] block[16,54]
      prelude[0]: Delim[14,15] value="."
      prelude[1]: Ident[15,16] value="a"
      declarations: Declaration[17,53] name="transform" name[17,26] value[27,53]
        value: Function[27,53] name="translateZ" name[27,37]
          value: Function[38,52] name="calc" name[38,42]
            value[0]: Percentage[43,45] value=0 integer value[43,44]
            value[1]: Whitespace[45,46] value=" "
            value[2]: Delim[46,47] value="+"
            value[3]: Whitespace[47,48] value=" "
            value[4]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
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
@scope(.card){.a{transform:translateZ(calc(0% + 1px))}}
```
