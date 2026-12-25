## tokenizes: tokens

```
this[0,4] .[4,5] name[5,6] =[7,8] num[9,10] ;[10,11] function[12,20] name[21,24] ([24,25] )[25,26] {[27,28] {[30,31] var[34,37] name[38,39] =[40,41] ([42,43] function[43,51] ([52,53] )[53,54] {[55,56] name[60,61] ;[61,62] }[65,66] )[66,67] ([67,68] num[68,69] ,[69,70] ([71,72] ([72,73] {[73,74] string[75,77|76,76]="" :[77,78] name[79,80] }[81,82] )[82,83] [[83,84] this[84,88] ][88,89] )[89,90] )[90,91] ;[91,92] }[94,95] }[96,97] name[98,101] ([101,102] )[102,103] ;[103,104] name[105,112] .[112,113] name[113,116] ([116,117] name[117,118] )[118,119] ;[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: MemberExpression[0,6]
        object: ThisExpression[0,4]
        property: Identifier[5,6] name="g"
      right: Literal[9,10] value=1 raw="1"
  body[1]: FunctionDeclaration[12,97]
    id: Identifier[21,24] name="run"
    body: BlockStatement[27,97]
      body: BlockStatement[30,95]
        body: VariableDeclaration[34,92] kind="var"
          declarations: VariableDeclarator[38,91]
            id: Identifier[38,39] name="p"
            init: CallExpression[42,91]
              callee: FunctionExpression[43,66]
                body: BlockStatement[55,66]
                  body: ExpressionStatement[60,62]
                    expression: Identifier[60,61] name="g"
              arguments[0]: Literal[68,69] value=5 raw="5"
              arguments[1]: MemberExpression[72,89] computed
                object: ObjectExpression[73,82]
                  properties: Property[75,80] kind="init"
                    key: Literal[75,77] raw="\"\""
                    value: Identifier[79,80] name="g"
                property: ThisExpression[84,88]
  body[2]: ExpressionStatement[98,104]
    expression: CallExpression[98,103]
      callee: Identifier[98,101] name="run"
  body[3]: ExpressionStatement[105,120]
    expression: CallExpression[105,119]
      callee: MemberExpression[105,116]
        object: Identifier[105,112] name="console"
        property: Identifier[113,116] name="log"
      arguments: Identifier[117,118] name="g"
```

## prints {"mode":"beautify"}: code

```
this.g = 1;
function run() {
  {
    var p =
      function () {
        g;
      }(5, { "": g }[this]);
  }
}
run();
console.log(g);
```

## prints {"mode":"minify"}: code

```
this.g=1;function run(){{var p=function(){g}(5,{"":g}[this])}}run();console.log(g);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
this.g=1;function run(){({"":g})[this],g}run(),console.log(g);
```

## prints {"mode":"copy"}: code

```
this.g = 1;
function run() {
	{
		var p = (function () {
			g;
		})(5, (({ "": g })[this]));
	}
}
run();
console.log(g);

```
