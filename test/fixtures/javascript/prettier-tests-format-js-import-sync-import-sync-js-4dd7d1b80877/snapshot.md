## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] ([11,12] string[12,22|13,21]="./foo.js" )[22,23] ;[23,24] import[26,32] .[32,33] name[33,37] ([37,38] string[38,50|39,49]="./foo.json" ,[50,51] {[52,53] with[54,58] :[58,59] {[60,61] name[62,66] :[66,67] string[68,74|69,73]="json" }[75,76] }[77,78] )[78,79] ;[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: MetaProperty[0,11]
        meta: Identifier[0,6] name="import"
        property: Identifier[7,11] name="sync"
      arguments: Literal[12,22] value="./foo.js" raw="\"./foo.js\""
  body[1]: ExpressionStatement[26,80]
    expression: CallExpression[26,79]
      callee: MetaProperty[26,37]
        meta: Identifier[26,32] name="import"
        property: Identifier[33,37] name="sync"
      arguments[0]: Literal[38,50] value="./foo.json" raw="\"./foo.json\""
      arguments[1]: ObjectExpression[52,78]
        properties: Property[54,76] kind="init"
          key: Identifier[54,58] name="with"
          value: ObjectExpression[60,76]
            properties: Property[62,74] kind="init"
              key: Identifier[62,66] name="type"
              value: Literal[68,74] value="json" raw="\"json\""
```

## parses: errors

```
warning[7,11]:unsupported-meta-property warning[33,37]:unsupported-meta-property
```

## prints {"mode":"beautify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:7)
```
