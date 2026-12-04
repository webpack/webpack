## tokenizes: tokens

```
at-keyword[0,7|1,7] whitespace[7,8] string[8,11|9,10] semicolon[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: AtRule[0,11] name="import" name[1,7]
    prelude[0]: Whitespace[7,8] value=" "
    prelude[1]: String[8,11] value="x" value[9,10]
```

## prints {"mode":"minify"}: code

```
@import "x";
```

## parses {"entry":"parseARule","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","rangeOf:block","startOf:block","endOf:block"]}: tree

```
AtRule[0,11] name="import" name[1,7]
  prelude[0]: Whitespace[7,8] value=" "
  prelude[1]: String[8,11] value="x" value[9,10]
```

## parses {"entry":"parseARule","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","rangeOf:block","startOf:block","endOf:block"]}: fields

```
AtRule[0,11] name="import" source="@import \"x\"" childCount=2 fieldCount:prelude=2 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
  Whitespace[7,8] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
  String[8,11] name="" source="\"x\"" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
```
