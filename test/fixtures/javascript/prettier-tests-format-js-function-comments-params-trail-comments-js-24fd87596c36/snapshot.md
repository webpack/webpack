## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[16,19] comment[22,41|24,41|22,24]// )[42,43] {[44,45] }[45,46] function[48,56] name[57,60] ([60,61] {[64,65] name[65,68] }[68,69] comment[72,91|74,91|72,74]// )[92,93] {[94,95] }[95,96] function[98,106] name[107,110] ([110,111] [[114,115] name[115,118] ][118,119] comment[122,141|124,141|122,124]// )[142,143] {[144,145] }[145,146] function[148,156] name[157,160] ([160,161] name[164,167] =[168,169] num[170,171] comment[174,193|176,193|174,176]// )[194,195] {[196,197] }[197,198] function[200,208] name[209,212] ([212,213] ...[216,219] name[219,222] comment[225,244|227,244|225,227]// )[245,246] {[247,248] }[248,249] end=250
```

## parses: tree

```
Program[0,250] sourceType="script"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,12] name="Foo"
    params: Identifier[16,19] name="bar"
    body: BlockStatement[44,46]
  body[1]: FunctionDeclaration[48,96]
    id: Identifier[57,60] name="Foo"
    params: ObjectPattern[64,69]
      properties: Property[65,68] shorthand kind="init"
        key: Identifier[65,68] name="bar"
        value: Identifier[65,68] name="bar"
    body: BlockStatement[94,96]
  body[2]: FunctionDeclaration[98,146]
    id: Identifier[107,110] name="Foo"
    params: ArrayPattern[114,119]
      elements: Identifier[115,118] name="bar"
    body: BlockStatement[144,146]
  body[3]: FunctionDeclaration[148,198]
    id: Identifier[157,160] name="Foo"
    params: AssignmentPattern[164,171]
      left: Identifier[164,167] name="bar"
      right: Literal[170,171] value=1 raw="1"
    body: BlockStatement[196,198]
  body[4]: FunctionDeclaration[200,249]
    id: Identifier[209,212] name="Foo"
    params: RestElement[216,222]
      argument: Identifier[219,222] name="bar"
    body: BlockStatement[247,249]
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'Foo' has already been declared (6:9)
```
