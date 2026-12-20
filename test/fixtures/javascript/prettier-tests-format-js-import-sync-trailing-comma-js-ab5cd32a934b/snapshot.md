## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] import[13,19] .[19,20] name[20,24] ([24,25] string[25,37|26,36]="./foo.json" ,[37,38] comment[39,46|41,44|39,41]/* )[46,47] ;[47,48] const[50,55] name[56,60] =[61,62] import[63,69] .[69,70] name[70,74] ([74,75] string[75,87|76,86]="./foo.json" ,[87,88] {[89,90] with[91,95] :[95,96] {[97,98] name[99,103] :[103,104] string[105,111|106,110]="json" }[112,113] }[114,115] ,[115,116] comment[117,124|119,122|117,119]/* )[124,125] ;[125,126] import[128,134] .[134,135] name[135,139] ([139,140] string[140,152|141,151]="./foo.json" ,[152,153] comment[154,158|156,158|154,156]// )[159,160] ;[160,161] import[162,168] .[168,169] name[169,173] ([173,174] string[174,186|175,185]="./foo.json" ,[186,187] {[188,189] with[190,194] :[194,195] {[196,197] name[198,202] :[202,203] string[204,210|205,209]="json" }[211,212] }[213,214] ,[214,215] comment[216,220|218,220|216,218]// )[221,222] ;[222,223] import[224,230] .[230,231] name[231,235] ([235,236] string[236,248|237,247]="./foo.json" ,[248,249] {[250,251] with[252,256] :[256,257] {[258,259] name[260,264] :[264,265] string[266,272|267,271]="json" }[273,274] }[275,276] ,[276,277] comment[278,285|280,283|278,280]/* )[285,286] ;[286,287] end=288
```

## parses: tree

```
Program[0,288] sourceType="module"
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
  body[2]: ExpressionStatement[128,161]
    expression: CallExpression[128,160]
      callee: MetaProperty[128,139]
        meta: Identifier[128,134] name="import"
        property: Identifier[135,139] name="sync"
      arguments: Literal[140,152] value="./foo.json" raw="\"./foo.json\""
  body[3]: ExpressionStatement[162,223]
    expression: CallExpression[162,222]
      callee: MetaProperty[162,173]
        meta: Identifier[162,168] name="import"
        property: Identifier[169,173] name="sync"
      arguments[0]: Literal[174,186] value="./foo.json" raw="\"./foo.json\""
      arguments[1]: ObjectExpression[188,214]
        properties: Property[190,212] kind="init"
          key: Identifier[190,194] name="with"
          value: ObjectExpression[196,212]
            properties: Property[198,210] kind="init"
              key: Identifier[198,202] name="type"
              value: Literal[204,210] value="json" raw="\"json\""
  body[4]: ExpressionStatement[224,287]
    expression: CallExpression[224,286]
      callee: MetaProperty[224,235]
        meta: Identifier[224,230] name="import"
        property: Identifier[231,235] name="sync"
      arguments[0]: Literal[236,248] value="./foo.json" raw="\"./foo.json\""
      arguments[1]: ObjectExpression[250,276]
        properties: Property[252,274] kind="init"
          key: Identifier[252,256] name="with"
          value: ObjectExpression[258,274]
            properties: Property[260,272] kind="init"
              key: Identifier[260,264] name="type"
              value: Literal[266,272] value="json" raw="\"json\""
```

## parses: errors

```
warning[20,24]:unsupported-meta-property warning[70,74]:unsupported-meta-property warning[135,139]:unsupported-meta-property warning[169,173]:unsupported-meta-property warning[231,235]:unsupported-meta-property
```

## prints {"mode":"beautify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:20)
```
