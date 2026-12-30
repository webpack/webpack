## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] class[8,13] {[14,15] }[15,16] ,[16,17] name[19,20] =[21,22] class[23,28] {[29,30] }[30,31] ;[31,32] ([33,34] function[34,42] ([43,44] name[44,45] )[45,46] {[47,48] var[50,53] name[54,55] =[56,57] class[58,63] extends[64,71] ([72,73] name[73,74] ?[75,76] name[77,78] :[79,80] name[81,82] )[82,83] {[84,85] }[85,86] ;[86,87] name[89,96] .[96,97] name[97,100] ([100,101] typeof[101,107] name[108,109] ,[109,110] new[111,114] name[115,116] ([116,117] )[117,118] instanceof[119,129] name[130,131] )[131,132] ;[132,133] }[134,135] )[135,136] ([136,137] name[137,141] .[141,142] name[142,148] ([148,149] )[149,150] </>/<=/>=[151,152] num[153,154] )[154,155] ;[155,156] end=157
```

## parses: tree

```
Program[0,157] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="var"
    declarations[0]: VariableDeclarator[4,16]
      id: Identifier[4,5] name="A"
      init: ClassExpression[8,16]
        body: ClassBody[14,16]
    declarations[1]: VariableDeclarator[19,31]
      id: Identifier[19,20] name="B"
      init: ClassExpression[23,31]
        body: ClassBody[29,31]
  body[1]: ExpressionStatement[33,156]
    expression: CallExpression[33,155]
      callee: FunctionExpression[34,135]
        params: Identifier[44,45] name="q"
        body: BlockStatement[47,135]
          body[0]: VariableDeclaration[50,87] kind="var"
            declarations: VariableDeclarator[54,86]
              id: Identifier[54,55] name="r"
              init: ClassExpression[58,86]
                superClass: ConditionalExpression[73,82]
                  test: Identifier[73,74] name="q"
                  consequent: Identifier[77,78] name="A"
                  alternate: Identifier[81,82] name="B"
                body: ClassBody[84,86]
          body[1]: ExpressionStatement[89,133]
            expression: CallExpression[89,132]
              callee: MemberExpression[89,100]
                object: Identifier[89,96] name="console"
                property: Identifier[97,100] name="log"
              arguments[0]: UnaryExpression[101,109] prefix operator="typeof"
                argument: Identifier[108,109] name="r"
              arguments[1]: BinaryExpression[111,131] operator="instanceof"
                left: NewExpression[111,118]
                  callee: Identifier[115,116] name="r"
                right: Identifier[130,131] name="A"
      arguments: BinaryExpression[137,154] operator="<"
        left: CallExpression[137,150]
          callee: MemberExpression[137,148]
            object: Identifier[137,141] name="Math"
            property: Identifier[142,148] name="random"
        right: Literal[153,154] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var A = class {}, B = class {};
(
  function (q) {
    var r = class extends(q ? A : B){};
    console.log(typeof r, new r() instanceof A);
  }
)(Math.random() < 2);
```

## prints {"mode":"minify"}: code

```
var A=class{},B=class{};(function(q){var r=class extends(q?A:B){};console.log(typeof r,new r instanceof A)})(Math.random()<2);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var A=class{},B=class{};!function(s){var a=class extends(s?A:B){};console.log(typeof a,new a instanceof A)}(Math.random()<2);
```

## prints {"mode":"copy"}: code

```
var A = class {},
	B = class {};
(function (q) {
	var r = class extends (q ? A : B) {};
	console.log(typeof r, new r() instanceof A);
})(Math.random() < 2);

```
