## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,32] value="--Purr-piratePlant"
```

## prints {"mode":"beautify"}: code

```
@custom-media --Purr-piratePlant;

```

## prints {"mode":"copy"}: code

```
@custom-media --Purr-piratePlant
```

## prints {"mode":"minify"}: code

```
@custom-media --Purr-piratePlant;
```
