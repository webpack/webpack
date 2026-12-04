## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="a" with[18,22] {[23,24] name[25,29] :[29,30] string[31,37|32,36]="json" ,[37,38] name[39,43] :[43,44] string[45,48|46,47]="x" }[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ImportDeclaration[0,51]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,17] value="a" raw="'a'"
    attributes[0]: ImportAttribute[25,37]
      key: Identifier[25,29] name="type"
      value: Literal[31,37] value="json" raw="'json'"
    attributes[1]: ImportAttribute[39,48]
      key: Identifier[39,43] name="type"
      value: Literal[45,48] value="x" raw="'x'"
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
