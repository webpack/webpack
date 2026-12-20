## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] function[7,11|7,10] ident[11,14] right-parenthesis[14,15] semicolon[15,16] ident[16,27] colon[27,28] number[28,29]integer right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="font" name[2,6] value[7,15]
      value: Function[7,15] name="var" name[7,10]
        value: Ident[11,14] value="--f"
    declarations[1]: Declaration[16,29] name="line-height" name[16,27] value[28,29]
      value: Number[28,29] value=2 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  font: var(--f);
  line-height: 2;
}

```

## prints {"mode":"minify"}: code

```
a{font:var(--f);line-height:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{font:var(--f);line-height:2}
```

## prints {"mode":"copy"}: code

```
a{font:var(--f);line-height:2}
```
