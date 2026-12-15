## tokenizes: tokens

```
length 642509, sha256 b68d366962ea34d4
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] whitespace[24,25] ident[25,28] whitespace[28,29] left-parenthesis[29,30] id
…
4] ident[68004,68007] right-curly-bracket[68007,68008] delim[68008,68009] ident[68009,68013] left-curly-bracket[68013,68014] right-curly-bracket[68014,68015] right-curly-bracket[68015,68016] end=68016
```

## parses: tree

```
length 1214292, sha256 a308831b4a6e5551
Stylesheet[0,68016]
  rules: AtRule[0,68016] name="supports" name[1,9] block[90,68016]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,
…
   value: Ident[68004,68007] value="red"
    rules[4020]: QualifiedRule[68008,68015] block[68013,68015]
      prelude[0]: Delim[68008,68009] value="."
      prelude[1]: Ident[68009,68013] value="last"
```

## prints {"mode":"beautify"}: code

```
length 124212, sha256 c8638030d9fb7aba
@supports (display: grid) and (transform-style: preserve-3d) and
  (backdrop-filter: blur(1px)) {
  @supports (display: grid) and (transform-style: preserve-3d) and
    (backdrop-filter: blur(1px)) {

…
.n3994 {
    color: red;
  }
  .n3995 {
    color: red;
  }
  .n3996 {
    color: red;
  }
  .n3997 {
    color: red;
  }
  .n3998 {
    color: red;
  }
  .n3999 {
    color: red;
  }
  .last {
  }
}

```

## prints {"mode":"minify"}: code

```
length 27213, sha256 7b55088947a82220
@supports(display:grid) and (transform-style:preserve-3d) and (backdrop-filter:blur(1px)){@supports(display:grid) and (transform-style:preserve-3d) and (backdrop-filter:blur(1px)){a{color:red}}@suppor
…
n970,.n971,.n972,.n973,.n974,.n975,.n976,.n977,.n978,.n979,.n98,.n980,.n981,.n982,.n983,.n984,.n985,.n986,.n987,.n988,.n989,.n99,.n990,.n991,.n992,.n993,.n994,.n995,.n996,.n997,.n998,.n999{color:red}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
length 156476, sha256 07e0cb3c775338bb
@supports (display: grid) and
    (transform-style: preserve-3d) and
    (backdrop-filter: blur(1px)) {
    @supports (display: grid) and
        (transform-style: preserve-3d)
        and (backdrop-f
…
      color: red;
    }
    .n3996 {
        color: red;
    }
    .n3997 {
        color: red;
    }
    .n3998 {
        color: red;
    }
    .n3999 {
        color: red;
    }
    .last {
    }
}

```

## prints {"mode":"beautify","transforms":{"foldCase":false},"source":"input.css"}: code

```
length 124212, sha256 940020865830f227
@supports (display: grid) and (transform-style: preserve-3d) and
  (backdrop-filter: blur(1px)) {
  @supports (display: grid) and (transform-style: preserve-3d) and
    (backdrop-filter: blur(1px)) {

…
.n3994 {
    color: red;
  }
  .n3995 {
    color: red;
  }
  .n3996 {
    color: red;
  }
  .n3997 {
    color: red;
  }
  .n3998 {
    color: red;
  }
  .n3999 {
    color: red;
  }
  .last {
  }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
length 27213, sha256 7b55088947a82220
@supports(display:grid) and (transform-style:preserve-3d) and (backdrop-filter:blur(1px)){@supports(display:grid) and (transform-style:preserve-3d) and (backdrop-filter:blur(1px)){a{color:red}}@suppor
…
n970,.n971,.n972,.n973,.n974,.n975,.n976,.n977,.n978,.n979,.n98,.n980,.n981,.n982,.n983,.n984,.n985,.n986,.n987,.n988,.n989,.n99,.n990,.n991,.n992,.n993,.n994,.n995,.n996,.n997,.n998,.n999{color:red}}
```

## prints {"mode":"copy"}: code

```
length 68016, sha256 4574f1922d768fff
@supports (display:grid) and (transform-style:preserve-3d) and (backdrop-filter:blur(1px)){@supports (display:grid) and (transform-style:preserve-3d) and (backdrop-filter:blur(1px)) { a { color:red; }
…
:red}.n3989{color:red}.n3990{color:red}.n3991{color:red}.n3992{color:red}.n3993{color:red}.n3994{color:red}.n3995{color:red}.n3996{color:red}.n3997{color:red}.n3998{color:red}.n3999{color:red}.last{}}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
length 124262, sha256 7ec89ebb7ef54c98
@supports (display: grid) and
  (transform-style: preserve-3d) and
  (backdrop-filter: blur(1px)) {
  @supports (display: grid) and
    (transform-style: preserve-3d) and
    (backdrop-filter: blur(1p
…
.n3994 {
    color: red;
  }
  .n3995 {
    color: red;
  }
  .n3996 {
    color: red;
  }
  .n3997 {
    color: red;
  }
  .n3998 {
    color: red;
  }
  .n3999 {
    color: red;
  }
  .last {
  }
}

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
length 124206, sha256 e92a79673d9fb692
@supports (display: grid) and (transform-style: preserve-3d) and (backdrop-filter: blur(1px)) {
  @supports (display: grid) and (transform-style: preserve-3d) and (backdrop-filter: blur(1px)) {
    a 
…
.n3994 {
    color: red;
  }
  .n3995 {
    color: red;
  }
  .n3996 {
    color: red;
  }
  .n3997 {
    color: red;
  }
  .n3998 {
    color: red;
  }
  .n3999 {
    color: red;
  }
  .last {
  }
}

```
