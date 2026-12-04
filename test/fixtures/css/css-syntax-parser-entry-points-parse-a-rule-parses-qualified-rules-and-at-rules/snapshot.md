## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] ident[11,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[2,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,15] name="color" name[4,9] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## parses {"entry":"parseARule","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","rangeOf:block","startOf:block","endOf:block"]}: tree

```
QualifiedRule[0,16] block[2,16]
  prelude[0]: Ident[0,1] value="a"
  prelude[1]: Whitespace[1,2] value=" "
  declarations: Declaration[4,15] name="color" name[4,9] value[11,14]
    value: Ident[11,14] value="red"
```

## parses {"entry":"parseARule","fields":["name","source","childCount","fieldCount:prelude","fieldCount:value","fieldCount:declarations","fieldCount:rules","rangeOf:block","startOf:block","endOf:block"]}: fields

```
QualifiedRule[0,16] name="" source="a { color: red }" childCount=2 fieldCount:prelude=2 fieldCount:value=0 fieldCount:declarations=1 fieldCount:rules=0 rangeOf:block=[2,16] startOf:block=2 endOf:block=16
  Ident[0,1] name="" source="a" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
  Whitespace[1,2] name="" source=" " childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
  Declaration[4,15] name="color" source="color: red " childCount=1 fieldCount:prelude=0 fieldCount:value=1 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
    Ident[11,14] name="" source="red" childCount=0 fieldCount:prelude=0 fieldCount:value=0 fieldCount:declarations=0 fieldCount:rules=0 rangeOf:block=null startOf:block=-1 endOf:block=-1
```
