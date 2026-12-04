## tokenizes: tokens

```
url[0,10|4,9] end=10
```

## parses: tree

```
Stylesheet[0,10]
```

## parses: errors

```
error[10,10]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Url[0,10] value="a.png" value[4,9]
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: tree

```
Url[0,10] value="a.png" value[4,9]
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: fields

```
Url[0,10] name="" value="a.png" flag:id=false fieldCount:declarations=0 fieldCount:rules=0 rangeOf:name=null rangeOf:value=[4,9]
```
