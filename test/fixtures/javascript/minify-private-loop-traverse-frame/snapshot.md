## tokenizes: tokens

```
function[9,17] name[18,21] ([21,22] name[22,26] )[26,27] {[28,29] var[42,45] name[46,54] =[55,56] function[57,65] ([65,66] name[66,69] )[69,70] {[71,72] var[89,92] name[93,94] =[95,96] name[97,100] .[100,101] name[101,105] ;[105,106] return[123,129] name[130,131] &&[132,134] name[135,136] .[136,137] name[137,138] ==/!=/===/!==[139,141] name[142,143] .[143,144] name[144,145] ;[145,146] }[159,160] ;[160,161] while[174,179] ([180,181] name[181,189] ([189,190] name[190,194] )[194,195] )[195,196] {[197,198] name[215,219] =[220,221] name[222,226] .[226,227] name[227,231] ;[231,232] }[245,246] return[259,265] name[266,270] ;[270,271] }[280,281] var[290,293] name[294,295] =[296,297] {[298,299] name[312,313] :[313,314] num[315,316] ,[316,317] name[330,331] :[331,332] num[333,334] ,[334,335] name[348,352] :[352,353] {[354,355] name[372,373] :[373,374] string[375,382|376,381]="hello" ,[382,383] }[396,397] }[406,407] ;[407,408] name[417,424] .[424,425] name[425,428] ([428,429] name[429,432] ([432,433] name[433,434] )[434,435] .[435,436] name[436,437] ,[437,438] name[439,442] ([442,443] {[443,444] name[444,445] :[446,447] string[448,455|449,454]="world" }[455,456] )[456,457] .[457,458] name[458,459] )[459,460] ;[460,461] end=467
```

## parses: tree

```
Program[0,467] sourceType="module"
  body[0]: FunctionDeclaration[9,281]
    id: Identifier[18,21] name="foo"
    params: Identifier[22,26] name="node"
    body: BlockStatement[28,281]
      body[0]: VariableDeclaration[42,161] kind="var"
        declarations: VariableDeclarator[46,160]
          id: Identifier[46,54] name="traverse"
          init: FunctionExpression[57,160]
            params: Identifier[66,69] name="obj"
            body: BlockStatement[71,160]
              body[0]: VariableDeclaration[89,106] kind="var"
                declarations: VariableDeclarator[93,105]
                  id: Identifier[93,94] name="i"
                  init: MemberExpression[97,105]
                    object: Identifier[97,100] name="obj"
                    property: Identifier[101,105] name="data"
              body[1]: ReturnStatement[123,146]
                argument: LogicalExpression[130,145] operator="&&"
                  left: Identifier[130,131] name="i"
                  right: BinaryExpression[135,145] operator="!="
                    left: MemberExpression[135,138]
                      object: Identifier[135,136] name="i"
                      property: Identifier[137,138] name="a"
                    right: MemberExpression[142,145]
                      object: Identifier[142,143] name="i"
                      property: Identifier[144,145] name="b"
      body[1]: WhileStatement[174,246]
        test: CallExpression[181,195]
          callee: Identifier[181,189] name="traverse"
          arguments: Identifier[190,194] name="node"
        body: BlockStatement[197,246]
          body: ExpressionStatement[215,232]
            expression: AssignmentExpression[215,231] operator="="
              left: Identifier[215,219] name="node"
              right: MemberExpression[222,231]
                object: Identifier[222,226] name="node"
                property: Identifier[227,231] name="data"
      body[2]: ReturnStatement[259,271]
        argument: Identifier[266,270] name="node"
  body[1]: VariableDeclaration[290,408] kind="var"
    declarations: VariableDeclarator[294,407]
      id: Identifier[294,295] name="x"
      init: ObjectExpression[298,407]
        properties[0]: Property[312,316] kind="init"
          key: Identifier[312,313] name="a"
          value: Literal[315,316] value=1 raw="1"
        properties[1]: Property[330,334] kind="init"
          key: Identifier[330,331] name="b"
          value: Literal[333,334] value=2 raw="2"
        properties[2]: Property[348,397] kind="init"
          key: Identifier[348,352] name="data"
          value: ObjectExpression[354,397]
            properties: Property[372,382] kind="init"
              key: Identifier[372,373] name="a"
              value: Literal[375,382] value="hello" raw="\"hello\""
  body[2]: ExpressionStatement[417,461]
    expression: CallExpression[417,460]
      callee: MemberExpression[417,428]
        object: Identifier[417,424] name="console"
        property: Identifier[425,428] name="log"
      arguments[0]: MemberExpression[429,437]
        object: CallExpression[429,435]
          callee: Identifier[429,432] name="foo"
          arguments: Identifier[433,434] name="x"
        property: Identifier[436,437] name="a"
      arguments[1]: MemberExpression[439,459]
        object: CallExpression[439,457]
          callee: Identifier[439,442] name="foo"
          arguments: ObjectExpression[443,456]
            properties: Property[444,455] kind="init"
              key: Identifier[444,445] name="a"
              value: Literal[448,455] value="world" raw="\"world\""
        property: Identifier[458,459] name="a"
```

## prints {"mode":"beautify"}: code

```
function foo(node) {
  var traverse = function (obj) {
    var i = obj.data;
    return i && i.a != i.b;
  };
  while (traverse(node)) {
    node = node.data;
  }
  return node;
}
var x = {
  a: 1,
  b: 2,
  data: {
    a: "hello",
  },
};
console.log(foo(x).a, foo({ a: "world" }).a);
```

## prints {"mode":"minify"}: code

```
function foo(node){var traverse=function(obj){var i=obj.data;return i&&i.a!=i.b};while(traverse(node)){node=node.data}return node}var x={a:1,b:2,data:{a:"hello"}};console.log(foo(x).a,foo({a:"world"}).a);
```

## prints {"compress":{"defaults":false,"collapse_vars":true,"evaluate":true,"inline":3,"join_vars":true,"loops":true,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false,"mode":"minify"}: code

```
function foo(node){for(var traverse;(traverse=node.data)&&traverse.a!=traverse.b;)node=node.data;return node}var x={a:1,b:2,data:{a:"hello"}};console.log(foo(x).a,foo({a:"world"}).a);
```

## prints {"compress":{"defaults":false,"collapse_vars":true,"evaluate":true,"inline":3,"join_vars":true,"loops":true,"passes":3,"reduce_vars":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false,"mode":"minify"}: code

```
function foo(node){for(var traverse;(traverse=node.data)&&traverse.a!=traverse.b;)node=node.data;return node}var x={a:1,b:2,data:{a:"hello"}};console.log(foo(x).a,foo({a:"world"}).a);
```

## prints {"mode":"copy"}: code

```

        function foo(node) {
            var traverse = function(obj) {
                var i = obj.data;
                return i && i.a != i.b;
            };
            while (traverse(node)) {
                node = node.data;
            }
            return node;
        }
        var x = {
            a: 1,
            b: 2,
            data: {
                a: "hello",
            }
        };
        console.log(foo(x).a, foo({a : "world"}).a);
    

```
