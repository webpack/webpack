## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] right-parenthesis[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: AtRule[0,13] name="scope" name[1,6] block[11,13]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,10] value="("
      value: Delim[8,9] value="&"
    prelude[2]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
@scope (&) {
}

```

## prints {"mode":"minify"}: code

```
@scope(&){}
```

## prints {"mode":"copy"}: code

```
@scope (&) {}
```
