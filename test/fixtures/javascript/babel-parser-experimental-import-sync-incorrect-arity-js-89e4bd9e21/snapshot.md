## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] import[13,19] .[19,20] name[20,24] ([24,25] )[25,26] ;[26,27] const[28,33] name[34,38] =[39,40] import[41,47] .[47,48] name[48,52] ([52,53] string[53,63|54,62]="./foo.js" ,[63,64] {[65,66] with[67,71] :[71,72] {[73,74] name[75,79] :[79,80] string[81,87|82,86]="json" }[87,88] }[89,90] ,[90,91] {[92,93] name[94,99] :[99,100] true[101,105] }[106,107] )[107,108] ;[108,109] end=110
```

## parses: tree

```
Program[0,110] sourceType="module"
  body[0]: VariableDeclaration[0,27] kind="const"
    declarations: VariableDeclarator[6,26]
      id: Identifier[6,10] name="mod1"
      init: CallExpression[13,26]
        callee: MetaProperty[13,24]
          meta: Identifier[13,19] name="import"
          property: Identifier[20,24] name="sync"
  body[1]: VariableDeclaration[28,109] kind="const"
    declarations: VariableDeclarator[34,108]
      id: Identifier[34,38] name="mod2"
      init: CallExpression[41,108]
        callee: MetaProperty[41,52]
          meta: Identifier[41,47] name="import"
          property: Identifier[48,52] name="sync"
        arguments[0]: Literal[53,63] value="./foo.js" raw="\"./foo.js\""
        arguments[1]: ObjectExpression[65,90]
          properties: Property[67,88] kind="init"
            key: Identifier[67,71] name="with"
            value: ObjectExpression[73,88]
              properties: Property[75,87] kind="init"
                key: Identifier[75,79] name="type"
                value: Literal[81,87] value="json" raw="\"json\""
        arguments[2]: ObjectExpression[92,107]
          properties: Property[94,105] kind="init"
            key: Identifier[94,99] name="defer"
            value: Literal[101,105] value=true raw="true"
```

## parses: errors

```
warning[20,24]:unsupported-meta-property warning[48,52]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:20)
```
