## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] right-square-bracket[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
SimpleBlock[0,3] value="["
  value: Ident[1,2] value="a"
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: tree

```
SimpleBlock[0,3] value="["
  value: Ident[1,2] value="a"
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: fields

```
SimpleBlock[0,3] name="" value="[" flag:id=false fieldCount:declarations=0 fieldCount:rules=0 rangeOf:name=null rangeOf:value=null
  Ident[1,2] name="" value="a" flag:id=false fieldCount:declarations=0 fieldCount:rules=0 rangeOf:name=null rangeOf:value=null
```
