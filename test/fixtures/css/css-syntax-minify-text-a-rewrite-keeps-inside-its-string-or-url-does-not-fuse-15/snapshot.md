## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] url[4,11|8,10] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,33] colon[33,34] string[34,55|35,54] right-curly-bracket[55,56] end=56
```

## parses: tree

```
length 654, sha256 741949fc8e2f291d
Stylesheet[0,56]
  rules[0]: QualifiedRule[0,23] block[2,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,22] block[11,22]
      prelude[0]: Del
…
23,24] value="."
    prelude[1]: Ident[24,25] value="w"
    declarations: Declaration[26,55] name="content" name[26,33] value[34,55]
      value: String[34,55] value="*/}.x{color:red}.z{" value[35,54]
```

## prints {"mode":"beautify"}: code

```
.a {
  &url(/*) {
    color: red;
  }
}
.w {
  content: "*/}.x{color:red}.z{";
}

```

## prints {"mode":"minify"}: code

```
.a{&url(/*){color:red}}.w{content:"*/}.x{color:red}.z{"}
```

## prints {"mode":"copy"}: code

```
.a{&url(/*){color:red}}.w{content:"*/}.x{color:red}.z{"}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(.a)url(/*){color:red}.w{content:"*/}.x{color:red}.z{"}
```
