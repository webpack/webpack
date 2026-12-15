## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] function[26,30|26,29] ident[30,35] right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="font-face" name[1,10] block[11,39]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,36] name="font-weight" name[13,24] value[26,36]
      value: Function[26,36] name="var" name[26,29]
        value: Ident[30,35] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-weight: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-weight:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@font-face { font-weight: var(--foo); }
```
