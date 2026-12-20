## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] function[11,17|11,16] ident[17,20] colon[20,21] whitespace[21,22] number[22,23]integer end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="container" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Function[11,23] name="style" name[11,16]
      value[0]: Ident[17,20] value="--x"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Number[22,23] value=1 integer value[22,23]
```

## prints {"mode":"beautify"}: code

```
@container style(--x: 1);

```

## prints {"mode":"copy"}: code

```
@container style(--x: 1
```

## prints {"mode":"minify"}: code

```
@container style(--x: 1);
```
