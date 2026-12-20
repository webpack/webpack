## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] right-parenthesis[9,10] whitespace[10,11] ident[11,13] whitespace[13,14] left-parenthesis[14,15] ident[15,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="scope" name[1,6] block[18,20]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,10] value="("
      value: Delim[8,9] value="&"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,13] value="to"
    prelude[4]: Whitespace[13,14] value=" "
    prelude[5]: SimpleBlock[14,17] value="("
      value: Ident[15,16] value="a"
    prelude[6]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@scope (&) to (a) {
}

```

## prints {"mode":"minify"}: code

```
@scope(&) to (a){}
```

## prints {"mode":"copy"}: code

```
@scope (&) to (a) {}
```
