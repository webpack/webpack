## tokenizes: tokens

```
import[0,6] name[7,12] name[13,14] name[15,19] string[20,23|21,22]="x" ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ImportDeclaration[0,24] phase="defer"
    specifiers: ImportDefaultSpecifier[13,14]
      local: Identifier[13,14] name="x"
    source: Literal[20,23] value="x" raw="\"x\""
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
