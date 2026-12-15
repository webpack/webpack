## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,17|11,16] ident[17,24] colon[24,25] whitespace[25,26] ident[26,31] right-parenthesis[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="container" name[1,10] block[32,34]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,32] name="STYLE" name[11,16]
      value[0]: Ident[17,24] value="--cards"
      value[1]: Colon[24,25] value=":"
      value[2]: Whitespace[25,26] value=" "
      value[3]: Ident[26,31] value="small"
```

## prints {"mode":"beautify"}: code

```
@container style(--cards: small) {
}

```

## prints {"mode":"copy"}: code

```
@container STYLE(--cards: small){}
```
