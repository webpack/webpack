## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,12] colon[12,13] whitespace[13,14] function[14,18|14,17] ident[18,23] right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="page" name[1,5] block[6,27]
    prelude: Whitespace[5,6] value=" "
    declarations: Declaration[8,24] name="size" name[8,12] value[14,24]
      value: Function[14,24] name="var" name[14,17]
        value: Ident[18,23] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@page {
  size: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@page{size:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@page { size: var(--foo); }
```
