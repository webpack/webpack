## tokenizes: tokens

```
colon[0,1] function[1,8|1,7] string[8,26|9,25] right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,41] colon[41,42] whitespace[42,43] number[43,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[28,47]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,27] name="import" name[1,7]
      value: String[8,26] value="path/to/file.css" value[9,25]
    prelude[2]: Whitespace[27,28] value=" "
    declarations: Declaration[30,44] name="my-property" name[30,41] value[43,44]
      value: Number[43,44] value=1 integer value[43,44]
```

## prints {"mode":"beautify"}: code

```
:import("path/to/file.css") {
  my-property: 1;
}

```

## prints {"mode":"minify"}: code

```
:import("path/to/file.css"){my-property:1}
```

## prints {"mode":"copy"}: code

```
:import("path/to/file.css") { my-property: 1; }
```
