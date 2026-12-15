## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] delim[6,7] ident[7,10] colon[10,11] function[11,15|11,14] delim[15,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="nest" name[1,5] block[18,20]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Delim[6,7] value="."
    prelude[2]: Ident[7,10] value="bar"
    prelude[3]: Colon[10,11] value=":"
    prelude[4]: Function[11,17] name="not" name[11,14]
      value: Delim[15,16] value="&"
    prelude[5]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
@nest .bar:not(&) {
}

```

## prints {"mode":"minify"}: code

```
@nest .bar:not(&){}
```

## prints {"mode":"copy"}: code

```
@nest .bar:not(&) {}
```
