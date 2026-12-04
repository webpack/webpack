## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] import[13,19] .[19,20] name[20,24] ([24,25] string[25,37|26,36]="./foo.json" ,[37,38] comment[39,46|41,44|39,41]/* )[46,47] ;[47,48] const[50,55] name[56,60] =[61,62] import[63,69] .[69,70] name[70,74] ([74,75] string[75,87|76,86]="./foo.json" ,[87,88] {[89,90] with[91,95] :[95,96] {[97,98] name[99,103] :[103,104] string[105,111|106,110]="json" }[112,113] }[114,115] ,[115,116] comment[117,124|119,122|117,119]/* )[124,125] ;[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body[0]: VariableDeclaration[0,48] kind="const"
    declarations: VariableDeclarator[6,47]
      id: Identifier[6,10] name="mod1"
      init: CallExpression[13,47]
        callee: MetaProperty[13,24]
          meta: Identifier[13,19] name="import"
          property: Identifier[20,24] name="sync"
        arguments: Literal[25,37] value="./foo.json" raw="\"./foo.json\""
  body[1]: VariableDeclaration[50,126] kind="const"
    declarations: VariableDeclarator[56,125]
      id: Identifier[56,60] name="mod2"
      init: CallExpression[63,125]
        callee: MetaProperty[63,74]
          meta: Identifier[63,69] name="import"
          property: Identifier[70,74] name="sync"
        arguments[0]: Literal[75,87] value="./foo.json" raw="\"./foo.json\""
        arguments[1]: ObjectExpression[89,115]
          properties: Property[91,113] kind="init"
            key: Identifier[91,95] name="with"
            value: ObjectExpression[97,113]
              properties: Property[99,111] kind="init"
                key: Identifier[99,103] name="type"
                value: Literal[105,111] value="json" raw="\"json\""
```

## parses: errors

```
warning[20,24]:unsupported-meta-property warning[70,74]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:20)
```
