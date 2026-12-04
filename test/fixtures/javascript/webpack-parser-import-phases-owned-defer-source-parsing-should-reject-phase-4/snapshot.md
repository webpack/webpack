## tokenizes: tokens

```
import[0,6] name[7,13] name[14,15] ,[15,16] {[17,18] name[19,20] }[21,22] name[23,27] string[28,31|29,30]="x" ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ImportDeclaration[0,32] phase="source"
    specifiers[0]: ImportDefaultSpecifier[14,15]
      local: Identifier[14,15] name="a"
    specifiers[1]: ImportSpecifier[19,20]
      imported: Identifier[19,20] name="b"
      local: Identifier[19,20] name="b"
    source: Literal[28,31] value="x" raw="\"x\""
```

## parses: errors

```
warning[7,13]:source-phase-import-requires-default
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: 'import source' can only be used with direct identifier specifier imports ('import source identifierName from ...'). (1:7)
```

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
throws: 'import source' can only be used with direct identifier specifier imports ('import source identifierName from ...'). (1:7)
```
