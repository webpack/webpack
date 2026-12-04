## tokenizes: tokens

```
import[0,6] name[7,13] *[14,15] name[16,18] name[19,20] name[21,25] string[26,29|27,28]="x" ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ImportDeclaration[0,30] phase="source"
    specifiers: ImportNamespaceSpecifier[14,20]
      local: Identifier[19,20] name="x"
    source: Literal[26,29] value="x" raw="\"x\""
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
