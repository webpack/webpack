## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] import[12,18] .[18,19] name[19,23] ([23,24] string[24,36|25,35]="./foo.json" ,[36,37] {[38,39] with[40,44] :[44,45] {[46,47] name[48,52] :[52,53] string[54,60|55,59]="json" }[61,62] }[63,64] )[64,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: VariableDeclaration[0,66] kind="const"
    declarations: VariableDeclarator[6,65]
      id: Identifier[6,9] name="mod"
      init: CallExpression[12,65]
        callee: MetaProperty[12,23]
          meta: Identifier[12,18] name="import"
          property: Identifier[19,23] name="sync"
        arguments[0]: Literal[24,36] value="./foo.json" raw="\"./foo.json\""
        arguments[1]: ObjectExpression[38,64]
          properties: Property[40,62] kind="init"
            key: Identifier[40,44] name="with"
            value: ObjectExpression[46,62]
              properties: Property[48,60] kind="init"
                key: Identifier[48,52] name="type"
                value: Literal[54,60] value="json" raw="\"json\""
```

## parses: errors

```
warning[19,23]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:19)
```
