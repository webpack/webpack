## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] function[24,32] ([33,34] name[34,35] )[35,36] {[37,38] return[39,45] name[46,47] .[47,48] name[48,49] }[50,51] ;[51,52] return[53,59] [[60,61] ([61,62] ([62,63] name[63,64] )[64,65] =>[66,68] name[69,70] )[70,71] ([71,72] comment[72,80|74,78|72,74]/* name[81,82] )[82,83] ,[83,84] ([85,86] function[86,94] ([95,96] )[96,97] {[98,99] comment[100,108|102,106|100,102]/* return[109,115] name[116,117] }[118,119] )[119,120] ([120,121] )[121,122] ,[122,123] name[124,125] ([125,126] comment[126,134|128,132|126,128]/* name[135,136] )[136,137] ][137,138] }[139,140] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body: FunctionDeclaration[0,140]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[14,140]
      body[0]: VariableDeclaration[16,52] kind="var"
        declarations: VariableDeclarator[20,51]
          id: Identifier[20,21] name="h"
          init: FunctionExpression[24,51]
            params: Identifier[34,35] name="x"
            body: BlockStatement[37,51]
              body: ReturnStatement[39,49]
                argument: MemberExpression[46,49]
                  object: Identifier[46,47] name="x"
                  property: Identifier[48,49] name="a"
      body[1]: ReturnStatement[53,138]
        argument: ArrayExpression[60,138]
          elements[0]: CallExpression[61,83]
            callee: ArrowFunctionExpression[62,70] expression
              params: Identifier[63,64] name="x"
              body: Identifier[69,70] name="x"
            arguments: Identifier[81,82] name="y"
          elements[1]: CallExpression[85,122]
            callee: FunctionExpression[86,119]
              body: BlockStatement[98,119]
                body: ReturnStatement[109,117]
                  argument: Identifier[116,117] name="y"
          elements[2]: CallExpression[124,137]
            callee: Identifier[124,125] name="h"
            arguments: Identifier[135,136] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  var h =
    function(x) {
      return x.a;
    };
  return [
    (x => x)(y),
    function() {
      return y;
    }(),
    h(y)
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(y){var h=function(x){return x.a};return[(x=>x)(y),function(){return y}(),h(y)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return[(n=>n)(/*! a */n),function(){/*! b */return n}(),function(n){return n.a}(/*! c */n)]}
```

## prints {"mode":"copy"}: code

```
function f(y) { var h = function (x) { return x.a }; return [((x) => x)(/*! a */ y), (function () { /*! b */ return y })(), h(/*! c */ y)] }
```
