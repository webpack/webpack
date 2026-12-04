## tokenizes: tokens

```
import[0,6] name[7,12] *[13,14] name[15,17] name[18,20] name[21,25] string[26,29|27,28]="x" ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ImportDeclaration[0,30] phase="defer"
    specifiers: ImportNamespaceSpecifier[13,20]
      local: Identifier[18,20] name="ns"
    source: Literal[26,29] value="x" raw="\"x\""
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
import defer*as ns from"x";
```

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
Program[0,30](body=[ImportDeclaration[0,30](specifiers=[ImportNamespaceSpecifier[13,20](local=Identifier[18,20](name="ns"))] source=Literal[26,29](value="x" raw="\"x\"") attributes=[] phase="defer")] sourceType="module")
```
