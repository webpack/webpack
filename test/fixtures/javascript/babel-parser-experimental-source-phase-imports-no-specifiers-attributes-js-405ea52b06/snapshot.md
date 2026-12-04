## tokenizes: tokens

```
import[0,6] name[7,13] {[14,15] }[15,16] name[17,21] string[22,25|23,24]="x" with[26,30] {[31,32] name[33,37] :[37,38] string[39,45|40,44]="json" }[46,47] ;[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ImportDeclaration[0,48] phase="source"
    source: Literal[22,25] value="x" raw="\"x\""
    attributes: ImportAttribute[33,45]
      key: Identifier[33,37] name="type"
      value: Literal[39,45] value="json" raw="\"json\""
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
