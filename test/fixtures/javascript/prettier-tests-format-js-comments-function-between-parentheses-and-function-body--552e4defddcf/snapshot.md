## tokenizes: tokens

```
function[0,8] name[9,29] ([29,30] )[30,31] comment[32,53|34,53|32,34]// {[54,55] return[58,64] num[65,67] }[68,69] ([71,72] function[72,80] name[81,86] ([86,87] )[87,88] comment[89,110|91,110|89,91]// {[111,112] return[115,121] num[122,124] }[125,126] )[126,127] ([127,128] )[128,129] ;[129,130] ([133,134] function[134,142] ([143,144] )[144,145] comment[146,167|148,167|146,148]// {[168,169] return[172,178] num[179,181] }[182,183] )[183,184] ([184,185] )[185,186] ;[186,187] comment[189,216|191,214|189,191]/* export[217,223] default[224,231] function[232,240] ([241,242] )[242,243] comment[244,265|246,265|244,246]// {[266,267] return[270,276] num[277,279] }[280,281] name[283,284] =[285,286] {[287,288] name[291,294] ([294,295] )[295,296] comment[299,320|301,320|299,301]// {[323,324] }[324,325] ,[325,326] name[330,333] :[333,334] function[335,343] ([343,344] )[344,345] comment[348,369|350,369|348,350]// {[372,373] }[373,374] ,[374,375] }[376,377] class[379,384] name[385,386] {[387,388] name[392,395] ([395,396] )[396,397] comment[400,421|402,421|400,402]// {[424,425] }[425,426] name[430,433] =[434,435] function[436,444] ([444,445] )[445,446] comment[449,470|451,470|449,451]// {[473,474] }[474,475] }[476,477] end=478
```

## parses: tree

```
Program[0,478] sourceType="module"
  body[0]: FunctionDeclaration[0,69]
    id: Identifier[9,29] name="function_declaration"
    body: BlockStatement[54,69]
      body: ReturnStatement[58,67]
        argument: Literal[65,67] value=42 raw="42"
  body[1]: ExpressionStatement[71,130]
    expression: CallExpression[71,129]
      callee: FunctionExpression[72,126]
        id: Identifier[81,86] name="named"
        body: BlockStatement[111,126]
          body: ReturnStatement[115,124]
            argument: Literal[122,124] value=42 raw="42"
  body[2]: ExpressionStatement[133,187]
    expression: CallExpression[133,186]
      callee: FunctionExpression[134,183]
        body: BlockStatement[168,183]
          body: ReturnStatement[172,181]
            argument: Literal[179,181] value=42 raw="42"
  body[3]: ExportDefaultDeclaration[217,281]
    declaration: FunctionDeclaration[232,281]
      body: BlockStatement[266,281]
        body: ReturnStatement[270,279]
          argument: Literal[277,279] value=42 raw="42"
  body[4]: ExpressionStatement[283,377]
    expression: AssignmentExpression[283,377] operator="="
      left: Identifier[283,284] name="a"
      right: ObjectExpression[287,377]
        properties[0]: Property[291,325] method kind="init"
          key: Identifier[291,294] name="foo"
          value: FunctionExpression[294,325]
            body: BlockStatement[323,325]
        properties[1]: Property[330,374] kind="init"
          key: Identifier[330,333] name="bar"
          value: FunctionExpression[335,374]
            body: BlockStatement[372,374]
  body[5]: ClassDeclaration[379,477]
    id: Identifier[385,386] name="A"
    body: ClassBody[387,477]
      body[0]: MethodDefinition[392,426] kind="method"
        key: Identifier[392,395] name="foo"
        value: FunctionExpression[395,426]
          body: BlockStatement[424,426]
      body[1]: PropertyDefinition[430,475]
        key: Identifier[430,433] name="bar"
        value: FunctionExpression[436,475]
          body: BlockStatement[473,475]
```

## prints {"mode":"beautify"}: code

```
function function_declaration() {
  return 42;
}

(
  function named() {
    return 42;
  }
)();

(
  function () {
    return 42;
  }
)();
export default function () {
  return 42;
}

a = {
  foo() {},
  bar: function () {},
};

class A {
  foo() {}
  bar=function () {};
}
```

## prints {"mode":"minify"}: code

```
function function_declaration(){return 42}(function named(){return 42})();(function(){return 42})();export default function(){return 42}a={foo(){},bar:function(){}};class A{foo(){}bar=function(){}}
```

## prints {"mode":"copy"}: code

```
function function_declaration()
// this is a function
{
  return 42
}

(function named()
// this is a function
{
  return 42
})();


(function ()
// this is a function
{
  return 42
})();

/* anonymous declaration */
export default function ()
// this is a function
{
  return 42
}

a = {
  foo()
  // this is a function
  {},

  bar: function()
  // this is a function
  {},
}

class A {

  foo()
  // this is a function
  {}

  bar = function()
  // this is a function
  {}
}

```
