## tokenizes: tokens

```
import[0,6] name[7,12] {[13,14] }[14,15] name[16,20] string[21,24|22,23]="x" ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ImportDeclaration[0,25] phase="defer"
    source: Literal[21,24] value="x" raw="\"x\""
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
