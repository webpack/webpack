## tokenizes: tokens

```
const[0,5] name[6,18] =[19,20] name[21,22] ([22,23] [[23,24] string[24,28|25,27]="id" ,[28,29] name[30,35] ][35,36] )[36,37] .[37,38] name[38,45] ([45,46] string[46,58|47,57]="transition" )[58,59] .[59,60] name[60,64] ([64,65] )[65,66] ;[66,67] name[69,76] .[76,77] name[77,80] ([80,81] name[81,87] .[87,88] name[88,94] ([94,95] name[95,102] )[102,103] .[103,104] name[104,107] ([107,108] name[108,117] )[117,118] .[118,119] name[119,124] ([124,125] +/-[125,126] num[126,127] ,[127,128] +/-[129,130] num[130,131] )[131,132] )[132,133] ;[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: VariableDeclaration[0,67] kind="const"
    declarations: VariableDeclarator[6,66]
      id: Identifier[6,18] name="fieldsToSend"
      init: CallExpression[21,66]
        callee: MemberExpression[21,64]
          object: CallExpression[21,59]
            callee: MemberExpression[21,45]
              object: CallExpression[21,37]
                callee: Identifier[21,22] name="_"
                arguments: ArrayExpression[23,36]
                  elements[0]: Literal[24,28] value="id" raw="\"id\""
                  elements[1]: Identifier[30,35] name="extra"
              property: Identifier[38,45] name="without"
            arguments: Literal[46,58] value="transition" raw="\"transition\""
          property: Identifier[60,64] name="uniq"
  body[1]: ExpressionStatement[69,134]
    expression: CallExpression[69,133]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments: CallExpression[81,132]
        callee: MemberExpression[81,124]
          object: CallExpression[81,118]
            callee: MemberExpression[81,107]
              object: CallExpression[81,103]
                callee: MemberExpression[81,94]
                  object: Identifier[81,87] name="values"
                  property: Identifier[88,94] name="filter"
                arguments: Identifier[95,102] name="isValid"
              property: Identifier[104,107] name="map"
            arguments: Identifier[108,117] name="extractId"
          property: Identifier[119,124] name="slice"
        arguments[0]: UnaryExpression[125,127] prefix operator="-"
          argument: Literal[126,127] value=5 raw="5"
        arguments[1]: UnaryExpression[129,131] prefix operator="-"
          argument: Literal[130,131] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const fieldsToSend = _(["id", extra]).without("transition").uniq();

console.log(values.filter(isValid).map(extractId).slice(-5, -1));
```

## prints {"mode":"minify"}: code

```
const fieldsToSend=_(["id",extra]).without("transition").uniq();console.log(values.filter(isValid).map(extractId).slice(-5,-1));
```

## prints {"mode":"copy"}: code

```
const fieldsToSend = _(["id", extra]).without("transition").uniq();

console.log(values.filter(isValid).map(extractId).slice(-5, -1));

```
