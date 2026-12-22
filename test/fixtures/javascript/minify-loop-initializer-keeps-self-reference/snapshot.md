## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,32] ([32,33] )[33,34] {[35,36] function[38,46] name[47,51] ([51,52] )[52,53] {[54,55] return[58,64] name[65,69] ;[69,70] }[72,73] while[75,80] ([81,82] name[82,86] .[86,87] name[87,93] </>/<=/>=[94,95] num[96,97] )[97,98] {[99,100] var[103,106] name[107,114] =[115,116] name[117,121] ([121,122] )[122,123] ;[123,124] name[127,131] .[131,132] name[132,136] ([136,137] name[137,144] )[144,145] ;[145,146] }[148,149] }[150,151] name[152,158] ([158,159] )[159,160] ;[160,161] name[162,169] .[169,170] name[170,173] ([173,174] name[174,178] [[178,179] num[179,180] ][180,181] ==/!=/===/!==[182,185] name[186,190] [[190,191] num[191,192] ][192,193] )[193,194] ;[194,195] end=196
```

## parses: tree

```
Program[0,196] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="const"
    declarations: VariableDeclarator[6,15]
      id: Identifier[6,10] name="seen"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,151]
    id: Identifier[26,32] name="repeat"
    body: BlockStatement[35,151]
      body[0]: FunctionDeclaration[38,73]
        id: Identifier[47,51] name="keep"
        body: BlockStatement[54,73]
          body: ReturnStatement[58,70]
            argument: Identifier[65,69] name="keep"
      body[1]: WhileStatement[75,149]
        test: BinaryExpression[82,97] operator="<"
          left: MemberExpression[82,93]
            object: Identifier[82,86] name="seen"
            property: Identifier[87,93] name="length"
          right: Literal[96,97] value=2 raw="2"
        body: BlockStatement[99,149]
          body[0]: VariableDeclaration[103,124] kind="var"
            declarations: VariableDeclarator[107,123]
              id: Identifier[107,114] name="current"
              init: CallExpression[117,123]
                callee: Identifier[117,121] name="keep"
          body[1]: ExpressionStatement[127,146]
            expression: CallExpression[127,145]
              callee: MemberExpression[127,136]
                object: Identifier[127,131] name="seen"
                property: Identifier[132,136] name="push"
              arguments: Identifier[137,144] name="current"
  body[2]: ExpressionStatement[152,161]
    expression: CallExpression[152,160]
      callee: Identifier[152,158] name="repeat"
  body[3]: ExpressionStatement[162,195]
    expression: CallExpression[162,194]
      callee: MemberExpression[162,173]
        object: Identifier[162,169] name="console"
        property: Identifier[170,173] name="log"
      arguments: BinaryExpression[174,193] operator="==="
        left: MemberExpression[174,181] computed
          object: Identifier[174,178] name="seen"
          property: Literal[179,180] value=0 raw="0"
        right: MemberExpression[186,193] computed
          object: Identifier[186,190] name="seen"
          property: Literal[191,192] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const seen = [];
function repeat() {
  function keep() {
    return keep;
  }
  while (seen.length < 2) {
    var current = keep();
    seen.push(current);
  }
}
repeat();
console.log(seen[0] === seen[1]);
```

## prints {"mode":"minify"}: code

```
const seen=[];function repeat(){function keep(){return keep}while(seen.length<2){var current=keep();seen.push(current)}}repeat();console.log(seen[0]===seen[1]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const seen=[];function repeat(){function keep(){return keep}for(;seen.length<2;){var current=keep();seen.push(current)}}repeat(),console.log(seen[0]===seen[1]);
```

## prints {"mode":"copy"}: code

```
const seen = [];
function repeat() {
	function keep() {
		return keep;
	}
	while (seen.length < 2) {
		var current = keep();
		seen.push(current);
	}
}
repeat();
console.log(seen[0] === seen[1]);

```
