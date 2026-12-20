## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,12] right-parenthesis[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: AtRule[0,15] name="scope" name[1,6] block[13,15]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,13] value="("
      value: Ident[8,12] value="root"
```

## prints {"mode":"beautify"}: code

```
@scope (root) {
}

```

## prints {"mode":"minify"}: code

```
@scope(root){}
```

## prints {"mode":"copy"}: code

```
@scope (root){}
```
