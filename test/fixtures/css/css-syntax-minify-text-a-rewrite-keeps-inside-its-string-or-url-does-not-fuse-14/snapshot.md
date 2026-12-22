## tokenizes: tokens

```
delim[0,1] left-curly-bracket[1,2] delim[2,3] delim[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,26] colon[26,27] string[27,48|28,47] right-curly-bracket[48,49] end=49
```

## parses: tree

```
length 599, sha256 ed664f72a257d93a
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,16] block[1,16]
    prelude: Delim[0,1] value="*"
    rules: QualifiedRule[2,15] block[4,15]
      prelude[0]: Delim[2,3] value="/"
      prelude[1]: Delim
…
16,17] value="."
    prelude[1]: Ident[17,18] value="w"
    declarations: Declaration[19,48] name="content" name[19,26] value[27,48]
      value: String[27,48] value="*/}.x{color:red}.z{" value[28,47]
```

## prints {"mode":"beautify"}: code

```
* {
  /& {
    color: red;
  }
}
.w {
  content: "*/}.x{color:red}.z{";
}

```

## prints {"mode":"minify"}: code

```
*{/&{color:red}}.w{content:"*/}.x{color:red}.z{"}
```

## prints {"mode":"copy"}: code

```
*{/&{color:red}}.w{content:"*/}.x{color:red}.z{"}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
/:is(*){color:red}.w{content:"*/}.x{color:red}.z{"}
```
