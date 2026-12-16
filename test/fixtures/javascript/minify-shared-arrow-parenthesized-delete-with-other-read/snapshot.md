## tokenizes: tokens

```
name[0,3] name[4,9] =[9,10] num[10,11] ;[11,12] name[12,18] .[18,19] name[19,33] ([33,34] name[34,41] ,[41,42] string[42,48|43,47]="pick" ,[48,49] {[49,50] name[50,53] ([53,54] )[54,55] {[55,56] return[56,62] ++/--[63,65] name[65,70] ==/!=/===/!==[70,73] num[73,74] }[74,75] }[75,76] )[76,77] ;[77,78] const[78,83] name[84,85] =[85,86] name[86,87] =>[87,89] name[89,96] .[96,97] name[97,101] ?[101,102] delete[102,108] ([109,110] comment[110,121|112,119|110,112]/* name[122,123] )[123,124] :[124,125] name[125,126] ;[126,127] name[127,134] .[134,135] name[135,138] ([138,139] name[139,140] ([140,141] num[141,142] )[142,143] ,[143,144] name[144,145] ([145,146] num[146,147] )[147,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="script"
  body[0]: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,9] name="count"
      init: Literal[10,11] value=0 raw="0"
  body[1]: ExpressionStatement[12,78]
    expression: CallExpression[12,77]
      callee: MemberExpression[12,33]
        object: Identifier[12,18] name="Object"
        property: Identifier[19,33] name="defineProperty"
      arguments[0]: Identifier[34,41] name="console"
      arguments[1]: Literal[42,48] value="pick" raw="\"pick\""
      arguments[2]: ObjectExpression[49,76]
        properties: Property[50,75] method kind="init"
          key: Identifier[50,53] name="get"
          value: FunctionExpression[53,75]
            body: BlockStatement[55,75]
              body: ReturnStatement[56,74]
                argument: BinaryExpression[63,74] operator="==="
                  left: UpdateExpression[63,70] prefix operator="++"
                    argument: Identifier[65,70] name="count"
                  right: Literal[73,74] value=1 raw="1"
  body[2]: VariableDeclaration[78,127] kind="const"
    declarations: VariableDeclarator[84,126]
      id: Identifier[84,85] name="f"
      init: ArrowFunctionExpression[86,126] expression
        params: Identifier[86,87] name="x"
        body: ConditionalExpression[89,126]
          test: MemberExpression[89,101]
            object: Identifier[89,96] name="console"
            property: Identifier[97,101] name="pick"
          consequent: UnaryExpression[102,124] prefix operator="delete"
            argument: Identifier[122,123] name="x"
          alternate: Identifier[125,126] name="x"
  body[3]: ExpressionStatement[127,150]
    expression: CallExpression[127,149]
      callee: MemberExpression[127,138]
        object: Identifier[127,134] name="console"
        property: Identifier[135,138] name="log"
      arguments[0]: CallExpression[139,143]
        callee: Identifier[139,140] name="f"
        arguments: Literal[141,142] value=2 raw="2"
      arguments[1]: CallExpression[144,148]
        callee: Identifier[144,145] name="f"
        arguments: Literal[146,147] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:102)
```

## prints {"compress":{"toplevel":true},"format":{"comments":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
let count=0;Object.defineProperty(console,"pick",{get:()=>++count===1});let f=x=>console.pick?delete/*! keep */x:x;console.log(f(2),f(2));
```
