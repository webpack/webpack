## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] var[22,25] name[26,27] =[28,29] ([30,31] name[31,32] ([32,33] )[33,34] ,[34,35] num[36,37] )[37,38] ;[38,39] return[41,47] name[48,49] +/-[50,51] num[52,53] ;[53,54] function[56,64] name[65,66] ([66,67] )[67,68] {[69,70] name[73,80] .[80,81] name[81,84] ([84,85] string[85,89|86,88]="in" ,[89,90] name[91,92] )[92,93] ;[93,94] }[96,97] }[98,99] name[100,107] ([107,108] )[108,109] ;[109,110] end=111
```

## parses: tree

```
Program[0,111] sourceType="module"
  body[0]: FunctionDeclaration[0,99]
    id: Identifier[9,16] name="hoisted"
    body: BlockStatement[19,99]
      body[0]: VariableDeclaration[22,39] kind="var"
        declarations: VariableDeclarator[26,38]
          id: Identifier[26,27] name="t"
          init: SequenceExpression[31,37]
            expressions[0]: CallExpression[31,34]
              callee: Identifier[31,32] name="h"
            expressions[1]: Literal[36,37] value=4 raw="4"
      body[1]: ReturnStatement[41,54]
        argument: BinaryExpression[48,53] operator="+"
          left: Identifier[48,49] name="t"
          right: Literal[52,53] value=1 raw="1"
      body[2]: FunctionDeclaration[56,97]
        id: Identifier[65,66] name="h"
        body: BlockStatement[69,97]
          body: ExpressionStatement[73,94]
            expression: CallExpression[73,93]
              callee: MemberExpression[73,84]
                object: Identifier[73,80] name="console"
                property: Identifier[81,84] name="log"
              arguments[0]: Literal[85,89] value="in" raw="\"in\""
              arguments[1]: Identifier[91,92] name="t"
  body[1]: ExpressionStatement[100,110]
    expression: CallExpression[100,109]
      callee: Identifier[100,107] name="hoisted"
```

## prints {"mode":"beautify"}: code

```
function hoisted() {
  var t = (h(), 4);
  return t + 1;
  function h() {
    console.log("in", t);
  }
}
hoisted();
```

## prints {"mode":"minify"}: code

```
function hoisted(){var t=(h(),4);return t+1;function h(){console.log("in",t)}}hoisted();
```

## prints {"mode":"minify","compress":{"unused":false},"sourceType":"script","mangle":false}: code

```
function hoisted(){var t=(h(),4);return t+1;function h(){console.log("in",t)}}hoisted();
```

## prints {"mode":"copy"}: code

```
function hoisted() {
	var t = (h(), 4);
	return t + 1;
	function h() {
		console.log("in", t);
	}
}
hoisted();

```
