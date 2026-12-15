## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,20] colon[20,21] whitespace[21,22] function[22,29|22,28] ident[29,36] right-parenthesis[36,37] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="top-right" name[1,10] block[11,40]
    prelude: Whitespace[10,11] value=" "
    declarations: Declaration[13,37] name="content" name[13,20] value[22,37]
      value: Function[22,37] name="string" name[22,28]
        value: Ident[29,36] value="Chapter"
```

## prints {"mode":"beautify"}: code

```
@top-right {
  content: string(Chapter);
}

```

## prints {"mode":"minify"}: code

```
@top-right{content:string(Chapter)}
```

## prints {"mode":"copy"}: code

```
@top-right { content: string(Chapter); }
```
