## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] ident[16,24] right-parenthesis[24,25] whitespace[25,26] function[26,30|26,29] ident[30,38] right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="margin" name[4,10] value[12,39]
      value[0]: Function[12,25] name="var" name[12,15]
        value: Ident[16,24] value="--margin"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Function[26,39] name="var" name[26,29]
        value: Ident[30,38] value="--margin"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--margin) var(--margin);
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--margin)var(--margin)}
```

## prints {"mode":"copy"}: code

```
a { margin: var(--margin) var(--margin); }
```
