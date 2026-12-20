## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] delim[11,12] whitespace[12,13] ident[13,16] whitespace[16,17] semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,17] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="foo"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Delim[11,12] value="."
    prelude[4]: Whitespace[12,13] value=" "
    prelude[5]: Ident[13,16] value="bar"
    prelude[6]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
@layer foo . bar;

```

## prints {"mode":"copy"}: code

```
@layer foo . bar ;
```

## prints {"mode":"minify"}: code

```
@layer foo . bar;
```
