## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: AtRule[0,10] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="x{"
```

## prints {"mode":"beautify"}: code

```
@layer x\{;

```

## prints {"mode":"copy"}: code

```
@layer x\{
```

## prints {"mode":"minify"}: code

```
@layer x\{;
```

## prints {"environment":{"browsers":["ie 9"]},"mode":"minify"}: code

```
@layer x\{;
```
