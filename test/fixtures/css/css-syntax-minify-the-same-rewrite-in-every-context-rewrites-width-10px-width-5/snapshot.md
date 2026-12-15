## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] function[34,39|34,38] function[39,43|39,42] ident[43,46] right-parenthesis[46,47] delim[47,48] number[48,49]integer right-parenthesis[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="supports" name[1,9] block[24,52]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,51] block[27,51]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,50] name="width" name[28,33] value[34,50]
        value: Function[34,50] name="calc" name[34,38]
          value[0]: Function[39,47] name="var" name[39,42]
            value: Ident[43,46] value="--w"
          value[1]: Delim[47,48] value="*"
          value[2]: Number[48,49] value=2 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{width:calc(var(--w)*2)}}
```
