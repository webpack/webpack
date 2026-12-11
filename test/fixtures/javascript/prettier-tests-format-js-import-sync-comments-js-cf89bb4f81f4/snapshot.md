## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* import[8,14] comment[15,22|17,20|15,17]/* .[23,24] comment[25,32|27,30|25,27]/* name[33,37] comment[38,45|40,43|38,40]/* ([46,47] string[47,57|48,56]="./foo.js" ,[57,58] comment[59,66|61,64|59,61]/* )[66,67] ;[67,68] comment[70,77|72,75|70,72]/* import[78,84] comment[85,92|87,90|85,87]/* .[93,94] comment[95,102|97,100|95,97]/* name[103,107] comment[108,115|110,113|108,110]/* ([116,117] string[117,129|118,128]="./foo.json" ,[129,130] {[131,132] with[133,137] :[137,138] {[139,140] name[141,145] :[145,146] string[147,153|148,152]="json" }[154,155] }[156,157] ,[157,158] comment[159,166|161,164|159,161]/* )[166,167] ;[167,168] end=169
```

## parses: tree

```
Program[0,169] sourceType="module"
  body[0]: ExpressionStatement[8,68]
    expression: CallExpression[8,67]
      callee: MetaProperty[8,37]
        meta: Identifier[8,14] name="import"
        property: Identifier[33,37] name="sync"
      arguments: Literal[47,57] value="./foo.js" raw="\"./foo.js\""
  body[1]: ExpressionStatement[78,168]
    expression: CallExpression[78,167]
      callee: MetaProperty[78,107]
        meta: Identifier[78,84] name="import"
        property: Identifier[103,107] name="sync"
      arguments[0]: Literal[117,129] value="./foo.json" raw="\"./foo.json\""
      arguments[1]: ObjectExpression[131,157]
        properties: Property[133,155] kind="init"
          key: Identifier[133,137] name="with"
          value: ObjectExpression[139,155]
            properties: Property[141,153] kind="init"
              key: Identifier[141,145] name="type"
              value: Literal[147,153] value="json" raw="\"json\""
```

## parses: errors

```
warning[33,37]:unsupported-meta-property warning[103,107]:unsupported-meta-property
```

## prints {"mode":"beautify"}: code

```
throws: The only valid meta property for import is 'import.meta' (6:0)
```
