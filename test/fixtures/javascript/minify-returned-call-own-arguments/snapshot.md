## tokenizes: tokens

```
function[0,8] name[9,23] ([23,24] name[24,30] ,[30,31] name[32,43] )[43,44] {[45,46] return[51,57] [[58,59] name[68,79] &&[80,82] name[83,94] .[94,95] name[95,100] ,[100,101] name[110,116] .[116,117] name[117,130] ,[130,131] ][136,137] .[146,147] name[147,153] ([153,154] name[154,160] .[160,161] name[161,165] )[165,166] }[167,168] function[170,178] name[179,195] ([195,196] )[196,197] {[198,199] const[202,207] name[208,214] =[215,216] {[217,218] name[218,231] :[231,232] string[233,239|234,238]="test" ,[239,240] name[241,245] :[245,246] [[247,248] ][248,249] }[249,250] ;[250,251] const[254,259] name[260,266] =[267,268] null[269,273] const[276,281] name[282,286] =[287,288] name[289,303] ([303,304] name[304,310] ,[310,311] name[312,318] )[318,319] ;[319,320] name[323,330] .[330,331] name[331,334] ([334,335] name[335,339] )[339,340] ;[340,341] }[342,343] name[345,361] ([361,362] )[362,363] ;[363,364] end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
  body[0]: FunctionDeclaration[0,168]
    id: Identifier[9,23] name="getDescription"
    params[0]: Identifier[24,30] name="option"
    params[1]: Identifier[32,43] name="parentGroup"
    body: BlockStatement[45,168]
      body: ReturnStatement[51,166]
        argument: CallExpression[58,166]
          callee: MemberExpression[58,153]
            object: ArrayExpression[58,137]
              elements[0]: LogicalExpression[68,100] operator="&&"
                left: Identifier[68,79] name="parentGroup"
                right: MemberExpression[83,100]
                  object: Identifier[83,94] name="parentGroup"
                  property: Identifier[95,100] name="label"
              elements[1]: MemberExpression[110,130]
                object: Identifier[110,116] name="option"
                property: Identifier[117,130] name="__labelPrefix"
            property: Identifier[147,153] name="concat"
          arguments: MemberExpression[154,165]
            object: Identifier[154,160] name="option"
            property: Identifier[161,165] name="tags"
  body[1]: FunctionDeclaration[170,343]
    id: Identifier[179,195] name="printDescription"
    body: BlockStatement[198,343]
      body[0]: VariableDeclaration[202,251] kind="const"
        declarations: VariableDeclarator[208,250]
          id: Identifier[208,214] name="option"
          init: ObjectExpression[217,250]
            properties[0]: Property[218,239] kind="init"
              key: Identifier[218,231] name="__labelPrefix"
              value: Literal[233,239] value="test" raw="'test'"
            properties[1]: Property[241,249] kind="init"
              key: Identifier[241,245] name="tags"
              value: ArrayExpression[247,249]
      body[1]: VariableDeclaration[254,273] kind="const"
        declarations: VariableDeclarator[260,273]
          id: Identifier[260,266] name="parent"
          init: Literal[269,273] raw="null"
      body[2]: VariableDeclaration[276,320] kind="const"
        declarations: VariableDeclarator[282,319]
          id: Identifier[282,286] name="desc"
          init: CallExpression[289,319]
            callee: Identifier[289,303] name="getDescription"
            arguments[0]: Identifier[304,310] name="option"
            arguments[1]: Identifier[312,318] name="parent"
      body[3]: ExpressionStatement[323,341]
        expression: CallExpression[323,340]
          callee: MemberExpression[323,334]
            object: Identifier[323,330] name="console"
            property: Identifier[331,334] name="log"
          arguments: Identifier[335,339] name="desc"
  body[2]: ExpressionStatement[345,364]
    expression: CallExpression[345,363]
      callee: Identifier[345,361] name="printDescription"
```

## prints {"mode":"beautify"}: code

```
function getDescription(option, parentGroup) {
  return [parentGroup && parentGroup.label, option.__labelPrefix].concat(
    option.tags
  );
}

function printDescription() {
  const option = { __labelPrefix: "test", tags: [] };
  const parent = null;
  const desc = getDescription(option, parent);
  console.log(desc);
}

printDescription();
```

## prints {"mode":"minify"}: code

```
function getDescription(option,parentGroup){return[parentGroup&&parentGroup.label,option.__labelPrefix].concat(option.tags)}function printDescription(){const option={__labelPrefix:"test",tags:[]};const parent=null;const desc=getDescription(option,parent);console.log(desc)}printDescription();
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":false,"mode":"minify"}: code

```
console.log([null,"test"].concat([]));
```

## prints {"mode":"copy"}: code

```
function getDescription(option, parentGroup) {
    return [
        parentGroup && parentGroup.label,
        option.__labelPrefix,
    ]
        .concat(option.tags)
}

function printDescription() {
  const option = {__labelPrefix: 'test', tags: []};
  const parent = null
  const desc = getDescription(option, parent);
  console.log(desc);
}

printDescription();
```
