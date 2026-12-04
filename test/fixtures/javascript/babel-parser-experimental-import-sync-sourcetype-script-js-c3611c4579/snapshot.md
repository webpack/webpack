## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] ([11,12] string[12,24|13,23]="./foo.json" )[24,25] ;[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: CallExpression[0,25]
      callee: MetaProperty[0,11]
        meta: Identifier[0,6] name="import"
        property: Identifier[7,11] name="sync"
      arguments: Literal[12,24] value="./foo.json" raw="\"./foo.json\""
```

## parses: errors

```
warning[7,11]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:7)
```
