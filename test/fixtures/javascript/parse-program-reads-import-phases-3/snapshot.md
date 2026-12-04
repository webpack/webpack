## tokenizes: tokens

```
import[0,6] name[7,12] name[13,14] name[15,19] string[20,23|21,22]="x" end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23] phase="defer"
    specifiers: ImportDefaultSpecifier[13,14]
      local: Identifier[13,14] name="a"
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

## parses {"entry":"parseProgram","options":{}}: tree

```
Program[0,23] sourceType="module"
  body: ImportDeclaration[0,23] phase="defer"
    specifiers: ImportDefaultSpecifier[13,14]
      local: Identifier[13,14] name="a"
    source: Literal[20,23] value="x" raw="\"x\""
```

## parses {"entry":"parseProgram","options":{}}: errors

```
warning[7,12]:defer-import-requires-namespace
```
