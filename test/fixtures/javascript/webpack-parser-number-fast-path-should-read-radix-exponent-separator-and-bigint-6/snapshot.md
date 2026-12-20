## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: VariableDeclaration[0,24] kind="var"
    declarations: VariableDeclarator[4,24]
      id: Identifier[4,5] name="x"
      init: Literal[8,24] value=1234567890123456 raw="1234567890123456"
```

## prints {"mode":"beautify"}: code

```
var x = 0x462d53c8abac0;
```

## prints {"mode":"minify"}: code

```
var x=0x462d53c8abac0;
```

## prints {"mode":"copy"}: code

```
var x = 1234567890123456
```
