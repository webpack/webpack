## tokenizes: tokens

```
function[9,17] name[18,19] ([19,20] name[20,21] ,[21,22] name[23,24] )[24,25] {[26,27] var[40,43] name[44,45] =[46,47] string[48,50|49,49]="" ;[50,51] var[64,67] name[68,69] =[70,71] name[72,73] ?[74,75] string[76,79|77,78]=">" :[80,81] string[82,85|83,84]="<" ;[85,86] if[99,101] ([102,103] name[103,104] )[104,105] name[106,107] _=[108,110] string[111,114|112,113]="=" ;[114,115] return[128,134] name[135,136] _=[137,139] name[140,141] ;[141,142] }[151,152] name[161,168] .[168,169] name[169,172] ([172,173] name[173,174] ([174,175] num[175,176] ,[176,177] num[178,179] )[179,180] ,[180,181] name[182,183] ([183,184] num[184,185] ,[185,186] num[187,188] )[188,189] ,[189,190] name[191,192] ([192,193] num[193,194] ,[194,195] num[196,197] )[197,198] ,[198,199] name[200,201] ([201,202] num[202,203] ,[203,204] num[205,206] )[206,207] )[207,208] ;[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: FunctionDeclaration[9,152]
    id: Identifier[18,19] name="f"
    params[0]: Identifier[20,21] name="a"
    params[1]: Identifier[23,24] name="b"
    body: BlockStatement[26,152]
      body[0]: VariableDeclaration[40,51] kind="var"
        declarations: VariableDeclarator[44,50]
          id: Identifier[44,45] name="c"
          init: Literal[48,50] raw="\"\""
      body[1]: VariableDeclaration[64,86] kind="var"
        declarations: VariableDeclarator[68,85]
          id: Identifier[68,69] name="d"
          init: ConditionalExpression[72,85]
            test: Identifier[72,73] name="b"
            consequent: Literal[76,79] value=">" raw="\">\""
            alternate: Literal[82,85] value="<" raw="\"<\""
      body[2]: IfStatement[99,115]
        test: Identifier[103,104] name="a"
        consequent: ExpressionStatement[106,115]
          expression: AssignmentExpression[106,114] operator="+="
            left: Identifier[106,107] name="c"
            right: Literal[111,114] value="=" raw="\"=\""
      body[3]: ReturnStatement[128,142]
        argument: AssignmentExpression[135,141] operator="+="
          left: Identifier[135,136] name="c"
          right: Identifier[140,141] name="d"
  body[1]: ExpressionStatement[161,209]
    expression: CallExpression[161,208]
      callee: MemberExpression[161,172]
        object: Identifier[161,168] name="console"
        property: Identifier[169,172] name="log"
      arguments[0]: CallExpression[173,180]
        callee: Identifier[173,174] name="f"
        arguments[0]: Literal[175,176] value=0 raw="0"
        arguments[1]: Literal[178,179] value=0 raw="0"
      arguments[1]: CallExpression[182,189]
        callee: Identifier[182,183] name="f"
        arguments[0]: Literal[184,185] value=0 raw="0"
        arguments[1]: Literal[187,188] value=1 raw="1"
      arguments[2]: CallExpression[191,198]
        callee: Identifier[191,192] name="f"
        arguments[0]: Literal[193,194] value=1 raw="1"
        arguments[1]: Literal[196,197] value=0 raw="0"
      arguments[3]: CallExpression[200,207]
        callee: Identifier[200,201] name="f"
        arguments[0]: Literal[202,203] value=1 raw="1"
        arguments[1]: Literal[205,206] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  var c = "";
  var d = b ? ">" : "<";
  if (a) c += "=";
  return c += d;
}
console.log(f(0, 0), f(0, 1), f(1, 0), f(1, 1));
```

## prints {"mode":"minify"}: code

```
function f(a,b){var c="";var d=b?">":"<";if(a)c+="=";return c+=d}console.log(f(0,0),f(0,1),f(1,0),f(1,1));
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"unused":true},"mangle":false}: code

```
function f(a,b){var c="";if(a)c+="=";return c+=b?">":"<"}console.log(f(0,0),f(0,1),f(1,0),f(1,1));
```

## prints {"mode":"copy"}: code

```

        function f(a, b) {
            var c = "";
            var d = b ? ">" : "<";
            if (a) c += "=";
            return c += d;
        }
        console.log(f(0, 0), f(0, 1), f(1, 0), f(1, 1));

```
