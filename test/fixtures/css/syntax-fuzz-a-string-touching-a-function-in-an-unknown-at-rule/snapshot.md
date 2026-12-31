## tokenizes: tokens

```
at-keyword[0,8|1,8] string[8,11|9,10] function[11,15|11,14] ident[15,18] right-parenthesis[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="importa" name[1,8]
    prelude[0]: String[8,11] value="x" value[9,10]
    prelude[1]: Function[11,19] name="var" name[11,14]
      value: Ident[15,18] value="--x"
```

## prints {"mode":"beautify"}: code

```
@importa "x" var(--x);

```

## prints {"mode":"minify"}: code

```
@importa"x"var(--x);
```

## prints {"mode":"copy"}: code

```
@importa"x"var(--x)
```
