## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] ([11,12] string[12,22|13,21]="./foo.js" )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: MetaProperty[0,11]
        meta: Identifier[0,6] name="import"
        property: Identifier[7,11] name="sync"
      arguments: Literal[12,22] value="./foo.js" raw="\"./foo.js\""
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
