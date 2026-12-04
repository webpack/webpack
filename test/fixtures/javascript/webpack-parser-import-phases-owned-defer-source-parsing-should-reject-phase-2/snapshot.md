## tokenizes: tokens

```
import[0,6] name[7,13] *[14,15] name[16,18] name[19,21] name[22,26] string[27,30|28,29]="x" ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ImportDeclaration[0,31] phase="source"
    specifiers: ImportNamespaceSpecifier[14,21]
      local: Identifier[19,21] name="ns"
    source: Literal[27,30] value="x" raw="\"x\""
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

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
throws: 'import source' can only be used with direct identifier specifier imports. (1:7)
```
