## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] function[8,12|8,11] string[12,16|13,15] right-parenthesis[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="atrule" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: Function[8,17] name="url" name[8,11]
      value: String[12,16] value=".." value[13,15]
```

## prints {"mode":"beautify"}: code

```
@atrule url("..");

```

## prints {"mode":"minify"}: code

```
@atrule url(..);
```

## prints {"mode":"copy"}: code

```
@atrule url('..')
```
