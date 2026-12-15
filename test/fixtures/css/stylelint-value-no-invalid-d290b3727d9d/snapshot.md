## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,16] colon[16,17] whitespace[17,18] right-parenthesis[18,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="font-face" name[1,10] block[11,22]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,19] name="src" name[13,16] value[18,19]
      value: RightParenthesis[18,19] value=")"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  src: );
}

```

## prints {"mode":"minify"}: code

```
@font-face{src:)}
```

## prints {"mode":"copy"}: code

```
@font-face { src: ); }
```
