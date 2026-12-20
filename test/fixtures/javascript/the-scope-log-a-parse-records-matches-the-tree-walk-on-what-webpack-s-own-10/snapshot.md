## tokenizes: tokens

```
([0,1] {[1,2] [[3,4] name[4,5] ][5,6] :[6,7] name[8,9] }[10,11] =[12,13] name[14,15] )[15,16] ;[16,17] ([18,19] {[19,20] [[21,22] name[22,23] ][23,24] :[24,25] num[26,27] ,[27,28] [[29,30] name[30,31] ][31,32] ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] )[39,40] ;[40,41] class[42,47] name[48,49] {[50,51] [[52,53] name[53,54] ][54,55] ([55,56] )[56,57] {[58,59] }[59,60] [[61,62] name[62,63] ][63,64] =[65,66] num[67,68] ;[68,69] }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[1,15] operator="="
      left: ObjectPattern[1,11]
        properties: Property[3,9] computed kind="init"
          key: Identifier[4,5] name="k"
          value: Identifier[8,9] name="v"
      right: Identifier[14,15] name="o"
  body[1]: ExpressionStatement[18,41]
    expression: ObjectExpression[19,39]
      properties[0]: Property[21,27] computed kind="init"
        key: Identifier[22,23] name="k"
        value: Literal[26,27] value=1 raw="1"
      properties[1]: Property[29,37] computed method kind="init"
        key: Identifier[30,31] name="m"
        value: FunctionExpression[32,37]
          body: BlockStatement[35,37]
  body[2]: ClassDeclaration[42,71]
    id: Identifier[48,49] name="C"
    body: ClassBody[50,71]
      body[0]: MethodDefinition[52,60] computed kind="method"
        key: Identifier[53,54] name="m"
        value: FunctionExpression[55,60]
          body: BlockStatement[58,60]
      body[1]: PropertyDefinition[61,69] computed
        key: Identifier[62,63] name="p"
        value: Literal[67,68] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
({ [k]: v } = o);
({ [k]: 1, [m]() {} });
class C {
  [m]() {}
  [p]=1;
}
```

## prints {"mode":"minify"}: code

```
({[k]:v}=o);({[k]:1,[m](){}});class C{[m](){}[p]=1}
```

## prints {"mode":"copy"}: code

```
({ [k]: v } = o); ({ [k]: 1, [m]() {} }); class C { [m]() {} [p] = 1; }
```
