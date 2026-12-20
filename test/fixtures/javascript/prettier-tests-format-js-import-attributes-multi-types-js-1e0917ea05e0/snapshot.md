## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,29|18,28]="./foo.json" with[30,34] {[35,36] name[37,41] :[41,42] string[43,49|44,48]="json" ,[49,50] name[51,55] :[55,56] string[57,62|58,61]="bar" }[63,64] ;[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: ImportDeclaration[0,65]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="json"
    source: Literal[17,29] value="./foo.json" raw="\"./foo.json\""
    attributes[0]: ImportAttribute[37,49]
      key: Identifier[37,41] name="type"
      value: Literal[43,49] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[51,62]
      key: Identifier[51,55] name="type"
      value: Literal[57,62] value="bar" raw="\"bar\""
```

## parses: errors

```
warning[51,55]:module-attributes-with-duplicate-keys
```

## prints {"mode":"beautify"}: code

```
throws: Duplicate attribute key 'type' (1:51)
```
