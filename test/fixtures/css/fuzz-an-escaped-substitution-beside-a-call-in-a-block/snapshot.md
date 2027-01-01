## tokenizes: tokens

```
at-keyword[0,8|1,8] left-parenthesis[8,9] function[9,14|9,13] ident[14,17] right-parenthesis[17,18] function[18,20|18,19] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="importa" name[1,8]
    prelude: SimpleBlock[8,20] value="("
      value[0]: Function[9,18] name="var" name[9,13]
        value: Ident[14,17] value="--x"
      value[1]: Function[18,20] name="a" name[18,19]
```

## prints {"mode":"beautify"}: code

```
@importa (\var(--x)a());

```

## prints {"mode":"minify"}: code

```
@importa (var(--x)a());
```

## prints {"mode":"copy"}: code

```
@importa(\var(--x)a(
```
