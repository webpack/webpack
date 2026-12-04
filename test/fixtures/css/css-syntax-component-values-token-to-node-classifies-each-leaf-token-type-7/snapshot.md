## tokenizes: tokens

```
function[0,4|0,3] number[4,5]integer right-parenthesis[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
```

## parses: errors

```
error[6,6]:eof-in-qualified-rule
```

## parses {"entry":"parseAComponentValue"}: tree

```
Function[0,6] name="foo" name[0,3]
  value: Number[4,5] value=1 integer value[4,5]
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: tree

```
Function[0,6] name="foo" name[0,3]
  value: Number[4,5] value=1 integer value[4,5]
```

## parses {"entry":"parseAComponentValue","fields":["name","value","flag:id","fieldCount:declarations","fieldCount:rules","rangeOf:name","rangeOf:value"]}: fields

```
Function[0,6] name="foo" value="" flag:id=false fieldCount:declarations=0 fieldCount:rules=0 rangeOf:name=[0,3] rangeOf:value=null
  Number[4,5] name="" value=1 flag:id=false fieldCount:declarations=0 fieldCount:rules=0 rangeOf:name=null rangeOf:value=[4,5]
```
