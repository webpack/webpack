## tokenizes: tokens

```
hash[0,3|1,3]# end=3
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
Hash[0,3] value="id" id name[1,3]
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: tree

```
Hash[0,3] value="id" id name[1,3]
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: fields

```
Hash[0,3] name="" value="id" flag:id=true fieldCount:declarations=0 fieldCount:rules=0 rangeOf:name=[1,3] rangeOf:value=null
```
