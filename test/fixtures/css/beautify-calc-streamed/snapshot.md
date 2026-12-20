## tokenizes: tokens

```
length 640673, sha256 4bfba3903d2d1475
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,23] colon[23,24] function[24,
…
lim[68401,68402] ident[68402,68407] left-curly-bracket[68407,68408] ident[68408,68413] colon[68413,68414] ident[68414,68417] right-curly-bracket[68417,68418] right-curly-bracket[68418,68419] end=68419
```

## parses: tree

```
length 1210970, sha256 bbe9d2783f8f39cf
Stylesheet[0,68419]
  rules: AtRule[0,68419] name="media" name[1,6] block[10,68419]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,136
…
alue="."
      prelude[1]: Ident[68402,68407] value="n3999"
      declarations: Declaration[68408,68417] name="color" name[68408,68413] value[68414,68417]
        value: Ident[68414,68417] value="red"
```

## prints {"mode":"beautify"}: code

```
length 124792, sha256 166a6b589d0e5162
@media all {
  .sum {
    width: calc(
      var(--very-long-first-size-name) + var(--very-long-second-size-name) +
        var(--very-long-third-size-name)
    );
  }
  .difference {
    width: calc(
…
r: red;
  }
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
}

```

## prints {"mode":"minify"}: code

```
length 28326, sha256 0654eaa9a2cd841d
@media all{.sum{width:calc(var(--very-long-first-size-name) + var(--very-long-second-size-name) + var(--very-long-third-size-name))}.difference{width:calc(var(--very-long-first-size-name) - var(--very
…
n970,.n971,.n972,.n973,.n974,.n975,.n976,.n977,.n978,.n979,.n98,.n980,.n981,.n982,.n983,.n984,.n985,.n986,.n987,.n988,.n989,.n99,.n990,.n991,.n992,.n993,.n994,.n995,.n996,.n997,.n998,.n999{color:red}}
```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
length 124570, sha256 e474e9099ca8499d
@media all {
  .sum {
    width: calc(
      var(--very-long-first-size-name) + var(--very-long-second-size-name) + var(--very-long-third-size-name)
    );
  }
  .difference {
    width: calc(var(--ve
…
r: red;
  }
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
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
length 158684, sha256 54177f74870475fa
@media all {
    .sum {
        width: calc(
            var(
                    --very-long-first-size-name
                ) +
                var(
                    --very-long-second-size-name

…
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
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
length 28326, sha256 0654eaa9a2cd841d
@media all{.sum{width:calc(var(--very-long-first-size-name) + var(--very-long-second-size-name) + var(--very-long-third-size-name))}.difference{width:calc(var(--very-long-first-size-name) - var(--very
…
n970,.n971,.n972,.n973,.n974,.n975,.n976,.n977,.n978,.n979,.n98,.n980,.n981,.n982,.n983,.n984,.n985,.n986,.n987,.n988,.n989,.n99,.n990,.n991,.n992,.n993,.n994,.n995,.n996,.n997,.n998,.n999{color:red}}
```

## prints {"mode":"copy"}: code

```
length 68419, sha256 029db31ff28f9897
@media all{.sum { width:calc(var(--very-long-first-size-name) + var(--very-long-second-size-name) + var(--very-long-third-size-name)); }
.difference { width:calc(var(--very-long-first-size-name) - var
…
8{color:red}.n3989{color:red}.n3990{color:red}.n3991{color:red}.n3992{color:red}.n3993{color:red}.n3994{color:red}.n3995{color:red}.n3996{color:red}.n3997{color:red}.n3998{color:red}.n3999{color:red}}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
length 125428, sha256 1149958303be3aa6
@media all {
  .sum {
    width: calc(
      var(--very-long-first-size-name) +
        var(
          --very-long-second-size-name
        ) +
        var(--very-long-third-size-name)
    );
  }
  .d
…
r: red;
  }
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
}

```
