## tokenizes: tokens

```
import[0,6] name[7,13] {[14,15] name[16,17] }[18,19] name[20,24] string[25,28|26,27]="x" ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ImportDeclaration[0,29] phase="source"
    specifiers: ImportSpecifier[16,17]
      imported: Identifier[16,17] name="x"
      local: Identifier[16,17] name="x"
    source: Literal[25,28] value="x" raw="\"x\""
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
throws: 'import source' can only be used with direct identifier specifier imports. (1:7)
```
