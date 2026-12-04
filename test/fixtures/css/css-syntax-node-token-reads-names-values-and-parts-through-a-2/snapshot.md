## tokenizes: tokens

```
string[0,3|1,2] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: tree

```
String[0,3] value="x" value[1,2]
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: fields

```
String[0,3] name="" value="x" flag:id=false fieldCount:declarations=0 fieldCount:rules=0 rangeOf:name=null rangeOf:value=[1,2]
```
