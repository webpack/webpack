## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,14] colon[14,15] whitespace[15,16] function[16,20|16,19] ident[20,25] right-parenthesis[25,26] semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: AtRule[0,29] name="page" name[1,5] block[6,29]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,26] name="margin" name[8,14] value[16,26]
      value: Function[16,26] name="var" name[16,19]
        value: Ident[20,25] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@page {
  margin: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@page{margin:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@page { margin: var(--foo); }
```
