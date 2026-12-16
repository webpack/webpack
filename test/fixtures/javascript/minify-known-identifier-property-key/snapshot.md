## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[15,16] :[16,17] num[18,19] }[20,21] ;[21,22] var[23,26] name[27,33] =[34,35] function[36,44] ([45,46] name[46,49] )[49,50] {[51,52] if[54,56] ([57,58] name[58,64] [[64,65] name[65,68] ][68,69] )[69,70] return[71,77] string[78,84|79,83]="PASS" ;[84,85] }[86,87] ;[87,88] name[89,96] .[96,97] name[97,100] ([100,101] name[101,107] ([107,108] string[108,111|109,110]="a" )[111,112] )[112,113] ;[113,114] end=115
```

## parses: tree

```
Program[0,115] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,21]
        properties: Property[15,19] kind="init"
          key: Identifier[15,16] name="a"
          value: Literal[18,19] value=1 raw="1"
  body[1]: VariableDeclaration[23,88] kind="var"
    declarations: VariableDeclarator[27,87]
      id: Identifier[27,33] name="lookup"
      init: FunctionExpression[36,87]
        params: Identifier[46,49] name="key"
        body: BlockStatement[51,87]
          body: IfStatement[54,85]
            test: MemberExpression[58,69] computed
              object: Identifier[58,64] name="object"
              property: Identifier[65,68] name="key"
            consequent: ReturnStatement[71,85]
              argument: Literal[78,84] value="PASS" raw="\"PASS\""
  body[2]: ExpressionStatement[89,114]
    expression: CallExpression[89,113]
      callee: MemberExpression[89,100]
        object: Identifier[89,96] name="console"
        property: Identifier[97,100] name="log"
      arguments: CallExpression[101,112]
        callee: Identifier[101,107] name="lookup"
        arguments: Literal[108,111] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
var object = { a: 1 };
var lookup =
  function(key) {
    if (object[key]) return "PASS";
  };
console.log(lookup("a"));
```

## prints {"mode":"minify"}: code

```
var object={a:1};var lookup=function(key){if(object[key])return"PASS"};console.log(lookup("a"));
```

## prints {"mode":"minify","compress":{"defaults":false,"hoist_props":true,"reduce_funcs":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":false}: code

```
console.log("PASS");
```

## prints {"mode":"minify","compress":{"defaults":false,"hoist_props":true,"reduce_funcs":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":true}: code

```
console.log("PASS");
```

## prints {"mode":"copy"}: code

```
var object = { a: 1 };
var lookup = function (key) {
	if (object[key]) return "PASS";
};
console.log(lookup("a"));

```
