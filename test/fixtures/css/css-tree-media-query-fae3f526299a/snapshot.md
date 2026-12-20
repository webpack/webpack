## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,12] name="media" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,12] value="("
      value[0]: Ident[8,10] value="fo"
      value[1]: SimpleBlock[10,12] value="{"
```

## prints {"mode":"beautify"}: code

```
@media (fo{});

```

## prints {"mode":"copy"}: code

```
@media (fo{}
```

## prints {"mode":"minify"}: code

```
@media (fo{});
```
