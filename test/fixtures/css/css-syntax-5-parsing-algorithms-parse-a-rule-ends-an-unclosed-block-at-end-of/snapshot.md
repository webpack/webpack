## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[1,5]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
      value: Number[4,5] value=1 integer value[4,5]
```

## prints {"mode":"minify"}: code

```
a{x:1}
```

## parses {"entry":"parseARule","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","rangeOf:block","startOf:block","endOf:block"]}: tree

```
QualifiedRule[0,5] block[1,5]
  prelude: Ident[0,1] value="a"
  declarations: Declaration[2,5] name="x" name[2,3] value[4,5]
    value: Number[4,5] value=1 integer value[4,5]
```

## parses {"entry":"parseARule","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","rangeOf:block","startOf:block","endOf:block"]}: fields

```
QualifiedRule[0,5] name="" source="a{x:1" childCount=1 fieldCount:prelude=1 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0 rangeOf:block=[1,5] startOf:block=1 endOf:block=5
  Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
  Declaration[2,5] name="x" source="x:1" childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
    Number[4,5] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
```
