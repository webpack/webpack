## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,23] left-curly-bracket[23,24] ident[24,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] at-keyword[35,45|36,45] whitespace[45,46] ident[46,47] left-curly-bracket[47,48] ident[48,50] left-curly-bracket[50,51] ident[51,58] colon[58,59] number[59,60]integer right-curly-bracket[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: AtRule[0,35] name="-webkit-keyframes" name[1,18] block[20,35]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,20] value="s"
    rules: QualifiedRule[21,34] block[23,34]
      prelude: Ident[21,23] value="to"
      declarations: Declaration[24,33] name="opacity" name[24,31] value[32,33]
        value: Number[32,33] value=1 integer value[32,33]
  rules[1]: AtRule[35,62] name="keyframes" name[36,45] block[47,62]
    prelude[0]: Whitespace[45,46] value=" "
    prelude[1]: Ident[46,47] value="s"
    rules: QualifiedRule[48,61] block[50,61]
      prelude: Ident[48,50] value="to"
      declarations: Declaration[51,60] name="opacity" name[51,58] value[59,60]
        value: Number[59,60] value=1 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes s {
  to {
    opacity: 1;
  }
}
@keyframes s {
  to {
    opacity: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
@keyframes s{to{opacity:1}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes s{to{opacity:1}}@keyframes s{to{opacity:1}}
```
