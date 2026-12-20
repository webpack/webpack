## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] hash[25,29|26,29]# semicolon[29,30] ident[30,35] colon[35,36] function[36,40|36,39] ident[40,43] right-parenthesis[43,44] right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="starting-style" name[1,15] block[15,46]
    rules: QualifiedRule[16,45] block[18,45]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations[0]: Declaration[19,29] name="color" name[19,24] value[25,29]
        value: Hash[25,29] value="fff" id name[26,29]
      declarations[1]: Declaration[30,44] name="color" name[30,35] value[36,44]
        value: Function[36,44] name="var" name[36,39]
          value: Ident[40,43] value="--c"
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{color:#fff;color:var(--c)}}
```
