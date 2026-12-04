## tokenizes: tokens

```
import[0,6] name[7,12] name[13,25] name[26,30] string[31,34|32,33]="x" ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ImportDeclaration[0,35] phase="defer"
    specifiers: ImportDefaultSpecifier[13,25]
      local: Identifier[13,25] name="notNamespace"
    source: Literal[31,34] value="x" raw="\"x\""
```

## parses: errors

```
warning[7,12]:defer-import-requires-namespace
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: 'import defer' can only be used with namespace imports ('import defer * as identifierName from ...'). (1:7)
```

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
throws: 'import defer' can only be used with namespace imports ('import defer * as identifierName from ...'). (1:7)
```
