## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] var[18,21] name[22,26] ;[26,27] name[28,33] ;[33,34] name[35,39] .[39,40] name[40,45] ;[45,46] }[47,48] name[49,56] =[57,58] name[59,64] ([65,66] )[66,67] =>[68,70] {[71,72] name[73,78] ([79,80] ([80,81] )[81,82] =>[83,85] {[86,87] }[87,88] )[88,89] ([89,90] )[90,91] .[91,92] name[92,96] ([96,97] ([97,98] )[98,99] =>[100,102] name[103,110] .[110,111] name[111,114] ([114,115] num[115,116] )[116,117] )[117,118] ;[118,119] }[120,121] ;[121,122] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body[0]: FunctionDeclaration[0,48]
    id: Identifier[9,13] name="read"
    body: BlockStatement[16,48]
      body[0]: VariableDeclaration[18,27] kind="var"
        declarations: VariableDeclarator[22,26]
          id: Identifier[22,26] name="name"
      body[1]: ExpressionStatement[28,34]
        expression: Identifier[28,33] name="Other"
      body[2]: ExpressionStatement[35,46]
        expression: MemberExpression[35,45]
          object: Identifier[35,39] name="name"
          property: Identifier[40,45] name="isNaN"
  body[1]: ExpressionStatement[49,122]
    expression: AssignmentExpression[49,121] operator="="
      left: Identifier[49,56] name="export1"
      right: ArrowFunctionExpression[59,121] async
        body: BlockStatement[71,121]
          body: ExpressionStatement[73,119]
            expression: AwaitExpression[73,118]
              argument: CallExpression[79,118]
                callee: MemberExpression[79,96]
                  object: CallExpression[79,91]
                    callee: ArrowFunctionExpression[80,88]
                      body: BlockStatement[86,88]
                  property: Identifier[92,96] name="then"
                arguments: ArrowFunctionExpression[97,117] expression
                  body: CallExpression[103,117]
                    callee: MemberExpression[103,114]
                      object: Identifier[103,110] name="console"
                      property: Identifier[111,114] name="log"
                    arguments: Literal[115,116] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function read() {
  var name;
  Other;
  name.isNaN;
}
export1 = async () => {
  await (() => {})().then(() => console.log(1));
};
```

## prints {"mode":"minify"}: code

```
function read(){var name;Other;name.isNaN}export1=async()=>{await(()=>{})().then(()=>console.log(1))};
```

## prints {"mode":"minify","ecma":2020,"sourceType":"script","module":false,"compress":{},"mangle":true}: code

```
function read(){var a;Other,a.isNaN}export1=async()=>{await(()=>{})().then(()=>console.log(1))};
```

## prints {"mode":"copy"}: code

```
function read() { var name; Other; name.isNaN; }
export1 = async () => { await (() => {})().then(() => console.log(1)); };

```
