## tokenizes: tokens

```
import[0,6] name[7,13] {[14,15] }[15,16] name[17,21] string[22,25|23,24]="x" ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ImportDeclaration[0,26] phase="source"
    source: Literal[22,25] value="x" raw="\"x\""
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
