## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] name[17,19] name[20,23] }[24,25] name[26,30] string[31,41|32,40]="foo.json" with[42,46] {[47,48] name[49,53] :[53,54] string[55,61|56,60]="json" ,[61,62] name[63,67] :[67,68] string[69,75|70,74]="html" }[76,77] ;[77,78] end=79
```

## parses: tree

```
Program[0,79] sourceType="module"
  body: ExportNamedDeclaration[0,78]
    specifiers: ExportSpecifier[9,23]
      local: Identifier[9,16] name="default"
      exported: Identifier[20,23] name="foo"
    source: Literal[31,41] value="foo.json" raw="\"foo.json\""
    attributes[0]: ImportAttribute[49,61]
      key: Identifier[49,53] name="type"
      value: Literal[55,61] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[63,75]
      key: Identifier[63,67] name="type"
      value: Literal[69,75] value="html" raw="\"html\""
```

## parses: errors

```
warning[63,67]:module-attributes-with-duplicate-keys
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate attribute key 'type' (1:63)
```
