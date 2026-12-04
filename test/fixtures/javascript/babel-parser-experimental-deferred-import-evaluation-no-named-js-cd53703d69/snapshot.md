## tokenizes: tokens

```
import[0,6] name[7,12] {[13,14] name[15,16] }[17,18] name[19,23] string[24,27|25,26]="x" ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ImportDeclaration[0,28] phase="defer"
    specifiers: ImportSpecifier[15,16]
      imported: Identifier[15,16] name="x"
      local: Identifier[15,16] name="x"
    source: Literal[24,27] value="x" raw="\"x\""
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
