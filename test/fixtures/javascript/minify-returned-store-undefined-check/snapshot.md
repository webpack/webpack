## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] var[22,25] name[26,31] =[32,33] void[34,38] num[39,40] ;[40,41] function[43,51] name[52,57] ([57,58] )[58,59] {[60,61] name[64,69] =[70,71] num[72,73] ;[73,74] }[76,77] name[79,84] ([84,85] )[85,86] ;[86,87] return[89,95] name[96,101] ==/!=/===/!==[102,105] void[106,110] num[111,112] ;[112,113] }[114,115] name[116,123] .[123,124] name[124,127] ([127,128] name[128,135] ([135,136] )[136,137] )[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: FunctionDeclaration[0,115]
    id: Identifier[9,16] name="written"
    body: BlockStatement[19,115]
      body[0]: VariableDeclaration[22,41] kind="var"
        declarations: VariableDeclarator[26,40]
          id: Identifier[26,31] name="value"
          init: UnaryExpression[34,40] prefix operator="void"
            argument: Literal[39,40] value=0 raw="0"
      body[1]: FunctionDeclaration[43,77]
        id: Identifier[52,57] name="write"
        body: BlockStatement[60,77]
          body: ExpressionStatement[64,74]
            expression: AssignmentExpression[64,73] operator="="
              left: Identifier[64,69] name="value"
              right: Literal[72,73] value=1 raw="1"
      body[2]: ExpressionStatement[79,87]
        expression: CallExpression[79,86]
          callee: Identifier[79,84] name="write"
      body[3]: ReturnStatement[89,113]
        argument: BinaryExpression[96,112] operator="==="
          left: Identifier[96,101] name="value"
          right: UnaryExpression[106,112] prefix operator="void"
            argument: Literal[111,112] value=0 raw="0"
  body[1]: ExpressionStatement[116,139]
    expression: CallExpression[116,138]
      callee: MemberExpression[116,127]
        object: Identifier[116,123] name="console"
        property: Identifier[124,127] name="log"
      arguments: CallExpression[128,137]
        callee: Identifier[128,135] name="written"
```

## prints {"mode":"beautify"}: code

```
function written() {
  var value = void 0;
  function write() {
    value = 1;
  }
  write();
  return value === void 0;
}
console.log(written());
```

## prints {"mode":"minify"}: code

```
function written(){var value=void 0;function write(){value=1}write();return value===void 0}console.log(written());
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(function(){var e=void 0;return(e=1)===void 0}());
```

## prints {"mode":"copy"}: code

```
function written() {
	var value = void 0;
	function write() {
		value = 1;
	}
	write();
	return value === void 0;
}
console.log(written());

```
