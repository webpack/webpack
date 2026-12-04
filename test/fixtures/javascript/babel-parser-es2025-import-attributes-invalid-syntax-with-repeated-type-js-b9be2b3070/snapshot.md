## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" with[27,31] {[32,33] name[34,38] :[38,39] string[40,46|41,45]="json" ,[46,47] name[48,52] :[52,53] string[54,60|55,59]="html" }[61,62] ;[62,63] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: ImportDeclaration[0,63]
    specifiers: ImportDefaultSpecifier[7,10]
      local: Identifier[7,10] name="foo"
    source: Literal[16,26] value="foo.json" raw="\"foo.json\""
    attributes[0]: ImportAttribute[34,46]
      key: Identifier[34,38] name="type"
      value: Literal[40,46] value="json" raw="\"json\""
    attributes[1]: ImportAttribute[48,60]
      key: Identifier[48,52] name="type"
      value: Literal[54,60] value="html" raw="\"html\""
```

## parses: errors

```
warning[48,52]:module-attributes-with-duplicate-keys
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate attribute key 'type' (1:48)
```
