## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] colon[5,6] whitespace[6,7] number[7,8]integer whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[2,10]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,9] name="x" name[4,5] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
```

## prints {"mode":"minify"}: code

```
a{x:1}
```

## parses {"entry":"parseARule","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","rangeOf:block","startOf:block","endOf:block"]}: tree

```
QualifiedRule[0,10] block[2,10]
  prelude[0]: Ident[0,1] value="a"
  prelude[1]: Whitespace[1,2] value=" "
  declarations: Declaration[4,9] name="x" name[4,5] value[7,8]
    value: Number[7,8] value=1 integer value[7,8]
```

## parses {"entry":"parseARule","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","rangeOf:block","startOf:block","endOf:block"]}: fields

```
QualifiedRule[0,10] name="" source="a { x: 1 }" childCount=2 fieldCount:prelude=2 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0 rangeOf:block=[2,10] startOf:block=2 endOf:block=10
  Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
  Whitespace[1,2] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
  Declaration[4,9] name="x" source="x: 1 " childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
    Number[7,8] name="" source="1" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
```
