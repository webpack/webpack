## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,27] value="--ape-ageLess"
```

## prints {"mode":"beautify"}: code

```
@custom-media --ape-ageLess;

```

## prints {"mode":"copy"}: code

```
@custom-media --ape-ageLess
```

## prints {"mode":"minify"}: code

```
@custom-media --ape-ageLess;
```
