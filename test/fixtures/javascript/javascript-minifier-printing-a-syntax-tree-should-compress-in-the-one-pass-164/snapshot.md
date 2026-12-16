## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] function[24,32] name[33,38] ([38,39] name[39,44] ,[44,45] name[46,53] )[53,54] {[55,56] this[57,61] .[61,62] name[62,67] =[68,69] name[70,75] ;[75,76] this[77,81] .[81,82] name[82,89] =[90,91] name[92,99] }[100,101] ;[101,102] return[103,109] [[110,111] new[111,114] name[115,116] ([116,117] name[117,118] ,[118,119] num[120,121] )[121,122] ,[122,123] new[124,127] name[128,129] ([129,130] name[130,131] ,[131,132] num[133,134] )[134,135] ][135,136] }[137,138] end=138
```

## parses: tree

```
Program[0,138] sourceType="module"
  body: FunctionDeclaration[0,138]
    id: Identifier[9,10] name="m"
    params: Identifier[11,12] name="o"
    body: BlockStatement[14,138]
      body[0]: VariableDeclaration[16,102] kind="var"
        declarations: VariableDeclarator[20,101]
          id: Identifier[20,21] name="T"
          init: FunctionExpression[24,101]
            id: Identifier[33,38] name="Token"
            params[0]: Identifier[39,44] name="label"
            params[1]: Identifier[46,53] name="options"
            body: BlockStatement[55,101]
              body[0]: ExpressionStatement[57,76]
                expression: AssignmentExpression[57,75] operator="="
                  left: MemberExpression[57,67]
                    object: ThisExpression[57,61]
                    property: Identifier[62,67] name="label"
                  right: Identifier[70,75] name="label"
              body[1]: ExpressionStatement[77,99]
                expression: AssignmentExpression[77,99] operator="="
                  left: MemberExpression[77,89]
                    object: ThisExpression[77,81]
                    property: Identifier[82,89] name="options"
                  right: Identifier[92,99] name="options"
      body[1]: ReturnStatement[103,136]
        argument: ArrayExpression[110,136]
          elements[0]: NewExpression[111,122]
            callee: Identifier[115,116] name="T"
            arguments[0]: Identifier[117,118] name="o"
            arguments[1]: Literal[120,121] value=1 raw="1"
          elements[1]: NewExpression[124,135]
            callee: Identifier[128,129] name="T"
            arguments[0]: Identifier[130,131] name="o"
            arguments[1]: Literal[133,134] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function m(o) {
  var T = function Token(label, options) {
    this.label = label;
    this.options = options;
  };
  return [new T(o, 1), new T(o, 2)];
}
```

## prints {"mode":"minify"}: code

```
function m(o){var T=function Token(label,options){this.label=label;this.options=options};return[new T(o,1),new T(o,2)]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function m(o){var n=function(label,options){this.label=label,this.options=options};return[new n(o,1),new n(o,2)]}
```

## prints {"mode":"copy"}: code

```
function m(o) { var T = function Token(label, options) { this.label = label; this.options = options }; return [new T(o, 1), new T(o, 2)] }
```
