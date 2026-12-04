## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] [[13,14] string[14,24|15,23]="./foo.js" ,[24,25] {[26,27] with[28,32] :[32,33] {[34,35] name[36,40] :[40,41] string[42,48|43,47]="json" }[49,50] }[51,52] ][52,53] ;[53,54] const[56,61] name[62,65] =[66,67] import[68,74] .[74,75] name[75,79] ([79,80] ...[80,83] name[83,87] )[87,88] ;[88,89] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: VariableDeclaration[0,54] kind="const"
    declarations: VariableDeclarator[6,53]
      id: Identifier[6,10] name="args"
      init: ArrayExpression[13,53]
        elements[0]: Literal[14,24] value="./foo.js" raw="\"./foo.js\""
        elements[1]: ObjectExpression[26,52]
          properties: Property[28,50] kind="init"
            key: Identifier[28,32] name="with"
            value: ObjectExpression[34,50]
              properties: Property[36,48] kind="init"
                key: Identifier[36,40] name="type"
                value: Literal[42,48] value="json" raw="\"json\""
  body[1]: VariableDeclaration[56,89] kind="const"
    declarations: VariableDeclarator[62,88]
      id: Identifier[62,65] name="mod"
      init: CallExpression[68,88]
        callee: MetaProperty[68,79]
          meta: Identifier[68,74] name="import"
          property: Identifier[75,79] name="sync"
        arguments: SpreadElement[80,87]
          argument: Identifier[83,87] name="args"
```

## parses: errors

```
warning[75,79]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (3:19)
```
