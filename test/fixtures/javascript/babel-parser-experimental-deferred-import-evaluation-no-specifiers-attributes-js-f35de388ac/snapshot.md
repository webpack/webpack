## tokenizes: tokens

```
import[0,6] name[7,12] {[13,14] }[14,15] name[16,20] string[21,24|22,23]="x" with[25,29] {[30,31] name[32,36] :[36,37] string[38,44|39,43]="json" }[45,46] ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body: ImportDeclaration[0,47] phase="defer"
    source: Literal[21,24] value="x" raw="\"x\""
    attributes: ImportAttribute[32,44]
      key: Identifier[32,36] name="type"
      value: Literal[38,44] value="json" raw="\"json\""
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
