## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] var[14,17] name[18,24] =[24,25] {[25,26] name[26,31] [[32,33] name[33,39] .[39,40] name[40,44] ([44,45] string[45,50|46,49]="key" )[50,51] &&[51,53] string[53,56|54,55]="p" ][56,57] ([57,58] )[58,59] {[59,60] return[60,66] name[67,72] num[73,74] }[74,75] }[75,76] ;[76,77] name[77,83] .[83,84] name[84,88] ([88,89] string[89,98|90,97]="created" )[98,99] ;[99,100] name[100,106] .[106,107] name[107,108] ([108,109] )[109,110] .[110,111] name[111,115] ([115,116] name[116,121] =>[121,123] name[123,130] .[130,131] name[131,134] ([134,135] name[135,141] .[141,142] name[142,146] ([146,147] string[147,150|148,149]="," )[150,151] ,[151,152] name[152,157] )[157,158] )[158,159] ;[159,160] end=161
```

## parses: tree

```
Program[0,161] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: VariableDeclaration[14,77] kind="var"
    declarations: VariableDeclarator[18,76]
      id: Identifier[18,24] name="object"
      init: ObjectExpression[25,76]
        properties: Property[26,75] computed method kind="init"
          key: LogicalExpression[33,56] operator="&&"
            left: CallExpression[33,51]
              callee: MemberExpression[33,44]
                object: Identifier[33,39] name="events"
                property: Identifier[40,44] name="push"
              arguments: Literal[45,50] value="key" raw="\"key\""
            right: Literal[53,56] value="p" raw="\"p\""
          value: FunctionExpression[57,75] async
            body: BlockStatement[59,75]
              body: ReturnStatement[60,74]
                argument: AwaitExpression[67,74]
                  argument: Literal[73,74] value=3 raw="3"
  body[2]: ExpressionStatement[77,100]
    expression: CallExpression[77,99]
      callee: MemberExpression[77,88]
        object: Identifier[77,83] name="events"
        property: Identifier[84,88] name="push"
      arguments: Literal[89,98] value="created" raw="\"created\""
  body[3]: ExpressionStatement[100,160]
    expression: CallExpression[100,159]
      callee: MemberExpression[100,115]
        object: CallExpression[100,110]
          callee: MemberExpression[100,108]
            object: Identifier[100,106] name="object"
            property: Identifier[107,108] name="p"
        property: Identifier[111,115] name="then"
      arguments: ArrowFunctionExpression[116,158] expression
        params: Identifier[116,121] name="value"
        body: CallExpression[123,158]
          callee: MemberExpression[123,134]
            object: Identifier[123,130] name="console"
            property: Identifier[131,134] name="log"
          arguments[0]: CallExpression[135,151]
            callee: MemberExpression[135,146]
              object: Identifier[135,141] name="events"
              property: Identifier[142,146] name="join"
            arguments: Literal[147,150] value="," raw="\",\""
          arguments[1]: Identifier[152,157] name="value"
```

## prints {"mode":"beautify"}: code

```
var events = [];
var object = {
  async [events.push("key") && "p"]() {
    return await 3;
  },
};
events.push("created");
object.p().then((value) => console.log(events.join(","), value));
```

## prints {"mode":"minify"}: code

```
var events=[];var object={async[events.push("key")&&"p"](){return await 3}};events.push("created");object.p().then(value=>console.log(events.join(","),value));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var events=[],object={[events.push(`key`)&&`p`]:async()=>await 3};events.push(`created`),object.p().then(value=>console.log(events.join(`,`),value));
```

## prints {"mode":"copy"}: code

```
var events=[];var object={async [events.push("key")&&"p"](){return await 3}};events.push("created");object.p().then(value=>console.log(events.join(","),value));

```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var events=[],object={[events.push(`key`)&&`p`]:async()=>await 3};events.push(`created`),object.p().then(value=>console.log(events.join(`,`),value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var events=[],object={[events.push(`key`)&&`p`]:async()=>await 3};events.push(`created`),object.p().then(value=>console.log(events.join(`,`),value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var events=[],object={[events.push(`key`)&&`p`]:async()=>await 3};events.push(`created`),object.p().then(value=>console.log(events.join(`,`),value));
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var events=[],object={[events.push(`key`)&&`p`]:async()=>await 3};events.push(`created`),object.p().then(value=>console.log(events.join(`,`),value));
```
