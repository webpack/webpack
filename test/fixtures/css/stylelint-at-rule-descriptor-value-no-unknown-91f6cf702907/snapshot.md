## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] string[26,38|27,37] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="font-face" name[1,10] block[11,41]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,38] name="font-family" name[13,24] value[26,38]
      value: String[26,38] value="var(--foo)" value[27,37]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "var(--foo)";
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:"var(--foo)"}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: "var(--foo)"; }
```
