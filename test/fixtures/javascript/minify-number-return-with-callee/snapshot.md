## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] )[33,34] {[35,36] return[37,43] num[44,45] ;[45,46] }[47,48] with[50,54] ([55,56] {[56,57] name[58,65] :[65,66] function[67,75] ([76,77] )[77,78] {[79,80] return[81,87] string[88,91|89,90]="0" ;[91,92] }[93,94] }[95,96] )[96,97] name[98,105] .[105,106] name[106,109] ([109,110] name[110,117] ([117,118] )[118,119] ==/!=/===/!==[120,123] num[124,125] )[125,126] ;[126,127] }[128,129] )[129,130] ([130,131] )[131,132] ;[132,133] end=134
```

## parses: tree

```
Program[0,134] sourceType="script"
  body: ExpressionStatement[0,133]
    expression: CallExpression[0,132]
      callee: FunctionExpression[1,129]
        body: BlockStatement[13,129]
          body[0]: FunctionDeclaration[16,48]
            id: Identifier[25,32] name="numeric"
            body: BlockStatement[35,48]
              body: ReturnStatement[37,46]
                argument: Literal[44,45] value=0 raw="0"
          body[1]: WithStatement[50,127]
            object: ObjectExpression[56,96]
              properties: Property[58,94] kind="init"
                key: Identifier[58,65] name="numeric"
                value: FunctionExpression[67,94]
                  body: BlockStatement[79,94]
                    body: ReturnStatement[81,92]
                      argument: Literal[88,91] value="0" raw="\"0\""
            body: ExpressionStatement[98,127]
              expression: CallExpression[98,126]
                callee: MemberExpression[98,109]
                  object: Identifier[98,105] name="console"
                  property: Identifier[106,109] name="log"
                arguments: BinaryExpression[110,125] operator="==="
                  left: CallExpression[110,119]
                    callee: Identifier[110,117] name="numeric"
                  right: Literal[124,125] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (3:1)
```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{"inline":false,"reduce_funcs":false},"mangle":true}: code

```
!function(){function numeric(){return 0}with({numeric:function(){return"0"}})console.log(numeric()===0)}();
```
