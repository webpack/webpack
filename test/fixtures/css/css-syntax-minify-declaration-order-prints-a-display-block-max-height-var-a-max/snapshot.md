## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] ident[10,15] semicolon[15,16] ident[16,26] colon[26,27] function[27,31|27,30] ident[31,34] right-parenthesis[34,35] semicolon[35,36] ident[36,44] colon[44,45] function[45,49|45,48] ident[49,52] right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="display" name[2,9] value[10,15]
      value: Ident[10,15] value="block"
    declarations[1]: Declaration[16,35] name="max-height" name[16,26] value[27,35]
      value: Function[27,35] name="var" name[27,30]
        value: Ident[31,34] value="--a"
    declarations[2]: Declaration[36,53] name="max-size" name[36,44] value[45,53]
      value: Function[45,53] name="var" name[45,48]
        value: Ident[49,52] value="--b"
```

## prints {"mode":"beautify"}: code

```
a {
  display: block;
  max-height: var(--a);
  max-size: var(--b);
}

```

## prints {"mode":"minify"}: code

```
a{max-height:var(--a);max-size:var(--b);display:block}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{max-height:var(--a);max-size:var(--b);display:block}
```

## prints {"mode":"copy"}: code

```
a{display:block;max-height:var(--a);max-size:var(--b)}
```
