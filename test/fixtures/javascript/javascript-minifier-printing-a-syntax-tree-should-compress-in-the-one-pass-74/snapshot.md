## tokenizes: tokens

```
name[0,1] =[1,2] string[2,4|3,3]="" *[4,5] ([5,6] name[6,7] =[7,8] string[8,11|9,10]="s" )[11,12] ;[12,13] name[13,14] =[14,15] string[15,17|16,16]="" +/-[17,18] ([18,19] name[19,20] _=[20,22] string[22,25|23,24]="s" )[25,26] ;[26,27] function[27,35] name[36,37] ([37,38] )[38,39] {[39,40] var[40,43] name[44,45] =[45,46] import[46,52] ([52,53] string[53,56|54,55]="x" )[56,57] ;[57,58] return[58,64] new[65,68] name[69,70] }[70,71] name[71,78] .[78,79] name[79,82] ([82,83] function[83,91] ([91,92] )[92,93] {[93,94] return[94,100] void[101,105] name[106,107] ([107,108] )[108,109] }[109,110] ([110,111] )[111,112] )[112,113] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="a"
      right: BinaryExpression[2,12] operator="*"
        left: Literal[2,4] raw="\"\""
        right: AssignmentExpression[6,11] operator="="
          left: Identifier[6,7] name="x"
          right: Literal[8,11] value="s" raw="\"s\""
  body[1]: ExpressionStatement[13,27]
    expression: AssignmentExpression[13,26] operator="="
      left: Identifier[13,14] name="b"
      right: BinaryExpression[15,26] operator="-"
        left: Literal[15,17] raw="\"\""
        right: AssignmentExpression[19,25] operator="+="
          left: Identifier[19,20] name="x"
          right: Literal[22,25] value="s" raw="\"s\""
  body[2]: FunctionDeclaration[27,71]
    id: Identifier[36,37] name="f"
    body: BlockStatement[39,71]
      body[0]: VariableDeclaration[40,58] kind="var"
        declarations: VariableDeclarator[44,57]
          id: Identifier[44,45] name="t"
          init: ImportExpression[46,57]
            source: Literal[53,56] value="x" raw="\"x\""
      body[1]: ReturnStatement[58,70]
        argument: NewExpression[65,70]
          callee: Identifier[69,70] name="t"
  body[3]: ExpressionStatement[71,113]
    expression: CallExpression[71,113]
      callee: MemberExpression[71,82]
        object: Identifier[71,78] name="console"
        property: Identifier[79,82] name="log"
      arguments: CallExpression[83,112]
        callee: FunctionExpression[83,110]
          body: BlockStatement[93,110]
            body: ReturnStatement[94,109]
              argument: UnaryExpression[101,109] prefix operator="void"
                argument: CallExpression[106,109]
                  callee: Identifier[106,107] name="g"
```

## prints {"mode":"beautify"}: code

```
a = "" * (x = "s");
b = "" - (x += "s");
function f() {
  var t = import("x");
  return new t();
}
console.log(
  function () {
    return void g();
  }()
);
```

## prints {"mode":"minify"}: code

```
a=""*(x="s");b=""-(x+="s");function f(){var t=import("x");return new t}console.log(function(){return void g()}());
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function f(){return new(import("x"))}a=""*(x="s"),b=""-(x+="s"),console.log(void g());
```

## prints {"mode":"copy"}: code

```
a=""*(x="s");b=""-(x+="s");function f(){var t=import("x");return new t}console.log(function(){return void g()}())
```
