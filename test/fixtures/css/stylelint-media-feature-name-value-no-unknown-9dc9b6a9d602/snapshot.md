## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,36] colon[36,37] whitespace[37,38] ident[38,44] right-parenthesis[44,45] whitespace[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="media" name[1,6] block[46,48]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,45] value="("
      value[0]: Ident[8,36] value="prefers-reduced-transparency"
      value[1]: Colon[36,37] value=":"
      value[2]: Whitespace[37,38] value=" "
      value[3]: Ident[38,44] value="reduce"
    prelude[2]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (prefers-reduced-transparency: reduce) {
}

```

## prints {"mode":"copy"}: code

```
@media (prefers-reduced-transparency: reduce) {}
```
