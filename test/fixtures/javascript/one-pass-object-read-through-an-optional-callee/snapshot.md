## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] const[16,21] name[22,23] =[24,25] {[26,27] name[30,31] :[31,32] num[33,34] ,[34,35] name[38,39] :[39,40] function[41,49] ([50,51] )[51,52] {[53,54] this[58,62] .[62,63] name[63,64] =[65,66] num[67,68] ;[68,69] }[72,73] }[75,76] ;[76,77] ([79,80] name[80,81] ?.[81,83] name[83,84] )[84,85] ([85,86] )[86,87] ;[87,88] return[90,96] name[97,98] .[98,99] name[99,100] ;[100,101] }[102,103] name[104,111] .[111,112] name[112,115] ([115,116] name[116,117] ([117,118] )[118,119] )[119,120] ;[120,121] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body[0]: FunctionDeclaration[0,103]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,103]
      body[0]: VariableDeclaration[16,77] kind="const"
        declarations: VariableDeclarator[22,76]
          id: Identifier[22,23] name="o"
          init: ObjectExpression[26,76]
            properties[0]: Property[30,34] kind="init"
              key: Identifier[30,31] name="x"
              value: Literal[33,34] value=1 raw="1"
            properties[1]: Property[38,73] kind="init"
              key: Identifier[38,39] name="f"
              value: FunctionExpression[41,73]
                body: BlockStatement[53,73]
                  body: ExpressionStatement[58,69]
                    expression: AssignmentExpression[58,68] operator="="
                      left: MemberExpression[58,64]
                        object: ThisExpression[58,62]
                        property: Identifier[63,64] name="x"
                      right: Literal[67,68] value=2 raw="2"
      body[1]: ExpressionStatement[79,88]
        expression: CallExpression[79,87]
          callee: ChainExpression[80,84]
            expression: MemberExpression[80,84] optional
              object: Identifier[80,81] name="o"
              property: Identifier[83,84] name="f"
      body[2]: ReturnStatement[90,101]
        argument: MemberExpression[97,100]
          object: Identifier[97,98] name="o"
          property: Identifier[99,100] name="x"
  body[1]: ExpressionStatement[104,121]
    expression: CallExpression[104,120]
      callee: MemberExpression[104,115]
        object: Identifier[104,111] name="console"
        property: Identifier[112,115] name="log"
      arguments: CallExpression[116,119]
        callee: Identifier[116,117] name="f"
```

## prints {"mode":"beautify"}: code

```
function f() {
  const o =
    {
      x: 1,
      f: function() {
        this.x = 2;
      }
    };
  (o?.f)();
  return o.x;
}
console.log(f());
```

## prints {"mode":"minify"}: code

```
function f(){const o={x:1,f:function(){this.x=2}};(o?.f)();return o.x}console.log(f());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(){let o={x:1,f:function(){this.x=2}};return(o?.f)(),o.x}console.log(f());
```

## prints {"mode":"copy"}: code

```
function f() {
	const o = {
		x: 1,
		f: function () {
			this.x = 2;
		}
	};
	(o?.f)();
	return o.x;
}
console.log(f());

```
