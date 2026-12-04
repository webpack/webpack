## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" ,[37,38] name[39,43] :[43,44] string[45,49|46,48]="js" }[50,51] ;[51,52] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body: ImportDeclaration[0,52]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="x"
    source: Literal[14,17] value="x" raw="\"x\""
    attributes[0]: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[39,49]
      key: Identifier[39,43] name="type"
      value: Literal[45,49] value="js" raw="\"js\""
```

## parses: errors

```
warning[39,43]:module-attributes-with-duplicate-keys
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate attribute key 'type' (1:39)
```
