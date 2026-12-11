## tokenizes: tokens

```
import[0,6] name[7,11] name[12,16] string[17,29|18,28]="./foo.json" name[30,36] {[37,38] name[39,43] :[43,44] string[45,51|46,50]="json" ,[51,52] name[53,57] :[57,58] string[59,64|60,63]="bar" }[65,66] ;[66,67] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body: ImportDeclaration[0,67]
    specifiers: ImportDefaultSpecifier[7,11]
      local: Identifier[7,11] name="json"
    source: Literal[17,29] value="./foo.json" raw="\"./foo.json\""
    attributes[0]: ImportAttribute[39,51]
      key: Identifier[39,43] name="type"
      value: Literal[45,51] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[53,64]
      key: Identifier[53,57] name="type"
      value: Literal[59,64] value="bar" raw="\"bar\""
```

## parses: errors

```
warning[53,57]:module-attributes-with-duplicate-keys
```

## prints {"mode":"beautify"}: code

```
throws: Duplicate attribute key 'type' (1:53)
```
