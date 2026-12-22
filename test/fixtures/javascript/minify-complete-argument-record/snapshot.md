## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] ,[14,15] name[16,17] :[17,18] num[19,20] }[21,22] ;[22,23] name[24,31] .[31,32] name[32,35] ([35,36] function[36,44] ([44,45] name[45,46] )[46,47] {[48,49] return[51,57] {[58,59] name[60,61] :[61,62] name[63,64] .[64,65] name[65,66] ,[66,67] name[68,69] :[69,70] name[71,72] .[72,73] name[73,74] }[75,76] ;[76,77] var[79,82] name[83,84] ;[84,85] }[86,87] ([87,88] name[88,89] )[89,90] )[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: VariableDeclaration[0,23] kind="var"
    declarations: VariableDeclarator[4,22]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,22]
        properties[0]: Property[10,14] kind="init"
          key: Identifier[10,11] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,20] kind="init"
          key: Identifier[16,17] name="b"
          value: Literal[19,20] value=2 raw="2"
  body[1]: ExpressionStatement[24,92]
    expression: CallExpression[24,91]
      callee: MemberExpression[24,35]
        object: Identifier[24,31] name="console"
        property: Identifier[32,35] name="log"
      arguments: CallExpression[36,90]
        callee: FunctionExpression[36,87]
          params: Identifier[45,46] name="c"
          body: BlockStatement[48,87]
            body[0]: ReturnStatement[51,77]
              argument: ObjectExpression[58,76]
                properties[0]: Property[60,66] kind="init"
                  key: Identifier[60,61] name="x"
                  value: MemberExpression[63,66]
                    object: Identifier[63,64] name="c"
                    property: Identifier[65,66] name="a"
                properties[1]: Property[68,74] kind="init"
                  key: Identifier[68,69] name="y"
                  value: MemberExpression[71,74]
                    object: Identifier[71,72] name="c"
                    property: Identifier[73,74] name="b"
            body[1]: VariableDeclaration[79,85] kind="var"
              declarations: VariableDeclarator[83,84]
                id: Identifier[83,84] name="o"
        arguments: Identifier[88,89] name="o"
```

## prints {"mode":"beautify"}: code

```
var o = { a: 1, b: 2 };
console.log(
  function (c) {
    return { x: c.a, y: c.b };
    var o;
  }(o)
);
```

## prints {"mode":"minify"}: code

```
var o={a:1,b:2};console.log(function(c){return{x:c.a,y:c.b};var o}(o));
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"inline":true,"pure_getters":"strict","reduce_vars":true,"toplevel":true,"unused":true},"mangle":false}: code

```
console.log({x:1,y:2});
```

## prints {"mode":"copy"}: code

```
var o = { a: 1, b: 2 };
console.log(function(c) {
	return { x: c.a, y: c.b };
	var o;
}(o));

```
