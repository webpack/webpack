## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] )[13,14] =>[15,17] {[18,19] name[22,28] ([28,29] name[29,33] ,[33,34] name[35,39] ,[39,40] name[41,45] )[45,46] .[46,47] name[47,54] ([54,55] {[55,56] name[56,63] :[63,64] string[65,71|66,70]="test" ,[71,72] name[73,84] :[84,85] string[86,91|87,90]="SMS" ,[91,92] name[93,99] :[99,100] string[101,110|102,109]="Unknown" ,[110,111] name[112,119] :[119,120] string[121,139|122,138]="11/01/2017 13:36" }[139,140] )[140,141] ;[141,142] }[143,144] ;[144,145] end=146
```

## parses: tree

```
Program[0,146] sourceType="module"
  body: VariableDeclaration[0,145] kind="const"
    declarations: VariableDeclarator[6,144]
      id: Identifier[6,9] name="foo"
      init: ArrowFunctionExpression[12,144]
        body: BlockStatement[18,144]
          body: ExpressionStatement[22,142]
            expression: CallExpression[22,141]
              callee: MemberExpression[22,54]
                object: CallExpression[22,46]
                  callee: Identifier[22,28] name="expect"
                  arguments[0]: Identifier[29,33] name="arg1"
                  arguments[1]: Identifier[35,39] name="arg2"
                  arguments[2]: Identifier[41,45] name="arg3"
                property: Identifier[47,54] name="toEqual"
              arguments: ObjectExpression[55,140]
                properties[0]: Property[56,71] kind="init"
                  key: Identifier[56,63] name="message"
                  value: Literal[65,71] value="test" raw="'test'"
                properties[1]: Property[73,91] kind="init"
                  key: Identifier[73,84] name="messageType"
                  value: Literal[86,91] value="SMS" raw="'SMS'"
                properties[2]: Property[93,110] kind="init"
                  key: Identifier[93,99] name="status"
                  value: Literal[101,110] value="Unknown" raw="'Unknown'"
                properties[3]: Property[112,139] kind="init"
                  key: Identifier[112,119] name="created"
                  value: Literal[121,139] value="11/01/2017 13:36" raw="'11/01/2017 13:36'"
```

## prints {"mode":"beautify"}: code

```
const foo =
  () => {
    expect(arg1, arg2, arg3).toEqual(
      {
        message: "test",
        messageType: "SMS",
        status: "Unknown",
        created: "11/01/2017 13:36"
      }
    );
  };
```

## prints {"mode":"minify"}: code

```
const foo=()=>{expect(arg1,arg2,arg3).toEqual({message:"test",messageType:"SMS",status:"Unknown",created:"11/01/2017 13:36"})};
```

## prints {"mode":"copy"}: code

```
const foo = () => {
  expect(arg1, arg2, arg3).toEqual({message: 'test', messageType: 'SMS', status: 'Unknown', created: '11/01/2017 13:36'});
};

```
