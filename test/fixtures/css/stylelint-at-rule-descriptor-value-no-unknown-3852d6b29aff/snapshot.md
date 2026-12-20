## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] function[10,16|10,15] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] ident[20,26] colon[26,27] whitespace[27,28] function[28,32|28,31] ident[32,37] right-parenthesis[37,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="function" name[1,9] block[18,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Function[10,17] name="--foo" name[10,15]
    prelude[2]: Whitespace[17,18] value=" "
    declarations: Declaration[20,38] name="result" name[20,26] value[28,38]
      value: Function[28,38] name="var" name[28,31]
        value: Ident[32,37] value="--bar"
```

## prints {"mode":"beautify"}: code

```
@function --foo() {
  result: var(--bar);
}

```

## prints {"mode":"minify"}: code

```
@function --foo(){result:var(--bar)}
```

## prints {"mode":"copy"}: code

```
@function --foo() { result: var(--bar); }
```
