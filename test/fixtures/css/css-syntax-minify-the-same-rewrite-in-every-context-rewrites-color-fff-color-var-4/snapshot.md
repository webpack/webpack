## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] hash[34,38|35,38]# semicolon[38,39] ident[39,44] colon[44,45] function[45,49|45,48] ident[49,52] right-parenthesis[52,53] right-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: AtRule[0,55] name="supports" name[1,9] block[24,55]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,54] block[27,54]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations[0]: Declaration[28,38] name="color" name[28,33] value[34,38]
        value: Hash[34,38] value="fff" id name[35,38]
      declarations[1]: Declaration[39,53] name="color" name[39,44] value[45,53]
        value: Function[45,53] name="var" name[45,48]
          value: Ident[49,52] value="--c"
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{color:#fff;color:var(--c)}}
```
