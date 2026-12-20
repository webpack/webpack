## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] hash[24,28|25,28]# semicolon[28,29] ident[29,34] colon[34,35] function[35,39|35,38] ident[39,42] right-parenthesis[42,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="scope" name[1,6] block[14,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,44] block[17,44]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations[0]: Declaration[18,28] name="color" name[18,23] value[24,28]
        value: Hash[24,28] value="fff" id name[25,28]
      declarations[1]: Declaration[29,43] name="color" name[29,34] value[35,43]
        value: Function[35,43] name="var" name[35,38]
          value: Ident[39,42] value="--c"
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{color:#fff;color:var(--c)}}
```
