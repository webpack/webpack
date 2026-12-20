## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,15] left-curly-bracket[15,16] ident[16,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="keyframes" name[1,10] block[12,27]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="s"
    rules: QualifiedRule[13,26] block[15,26]
      prelude: Ident[13,15] value="to"
      declarations: Declaration[16,25] name="opacity" name[16,23] value[24,25]
        value: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
@keyframes s {
  to {
    opacity: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@keyframes s{to{opacity:1}}
```
