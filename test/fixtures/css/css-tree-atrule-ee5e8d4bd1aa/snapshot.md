## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] right-parenthesis[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="scope" name[1,6] block[17,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,9] value="to"
    prelude[2]: Whitespace[9,10] value=" "
    prelude[3]: SimpleBlock[10,17] value="("
      value: Ident[11,16] value="limit"
```

## prints {"mode":"beautify"}: code

```
@scope to (limit) {
}

```

## prints {"mode":"minify"}: code

```
@scope to (limit){}
```

## prints {"mode":"copy"}: code

```
@scope to (limit){}
```
