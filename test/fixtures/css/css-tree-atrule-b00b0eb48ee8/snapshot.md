## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] ident[6,10] delim[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: AtRule[0,11] name="bada" name[1,5]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Ident[6,10] value="boom"
    prelude[2]: Delim[10,11] value="!"
```

## prints {"mode":"beautify"}: code

```
@bada boom!;

```

## prints {"mode":"copy"}: code

```
@bada boom!
```

## prints {"mode":"minify"}: code

```
@bada boom!;
```
