## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] ident[17,20] right-parenthesis[20,21] semicolon[21,22] ident[22,30] colon[30,31] function[31,35|31,34] ident[35,38] right-parenthesis[38,39] semicolon[39,40] ident[40,47] colon[47,48] ident[48,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="max-height" name[2,12] value[13,21]
      value: Function[13,21] name="var" name[13,16]
        value: Ident[17,20] value="--a"
    declarations[1]: Declaration[22,39] name="max-size" name[22,30] value[31,39]
      value: Function[31,39] name="var" name[31,34]
        value: Ident[35,38] value="--b"
    declarations[2]: Declaration[40,53] name="display" name[40,47] value[48,53]
      value: Ident[48,53] value="block"
```

## prints {"mode":"beautify"}: code

```
a {
  max-height: var(--a);
  max-size: var(--b);
  display: block;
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
a{max-height:var(--a);max-size:var(--b);display:block}
```
