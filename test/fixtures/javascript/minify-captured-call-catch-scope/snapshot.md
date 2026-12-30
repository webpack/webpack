## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] function[13,21] ([22,23] name[23,28] )[28,29] {[30,31] const[33,38] name[39,43] =[44,45] ([46,47] )[47,48] =>[49,51] name[52,57] ;[57,58] try[60,63] {[64,65] throw[68,73] num[74,75] ;[75,76] }[78,79] catch[80,85] ([86,87] name[87,92] )[92,93] {[94,95] return[98,104] [[105,106] name[106,110] ([110,111] )[111,112] ,[112,113] name[114,119] ,[119,120] name[121,126] ][126,127] ;[127,128] }[130,131] }[132,133] )[133,134] ([134,135] num[135,136] )[136,137] )[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body: ExpressionStatement[0,139]
    expression: CallExpression[0,138]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,137]
        callee: FunctionExpression[13,133]
          params: Identifier[23,28] name="value"
          body: BlockStatement[30,133]
            body[0]: VariableDeclaration[33,58] kind="const"
              declarations: VariableDeclarator[39,57]
                id: Identifier[39,43] name="read"
                init: ArrowFunctionExpression[46,57] expression
                  body: Identifier[52,57] name="value"
            body[1]: TryStatement[60,131]
              block: BlockStatement[64,79]
                body: ThrowStatement[68,76]
                  argument: Literal[74,75] value=2 raw="2"
              handler: CatchClause[80,131]
                param: Identifier[87,92] name="value"
                body: BlockStatement[94,131]
                  body: ReturnStatement[98,128]
                    argument: ArrayExpression[105,127]
                      elements[0]: CallExpression[106,112]
                        callee: Identifier[106,110] name="read"
                      elements[1]: Identifier[114,119] name="value"
                      elements[2]: Identifier[121,126] name="value"
        arguments: Literal[135,136] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log(
  function (value) {
    const read = () => value;
    try {
      throw 2;
    } catch (value) {
      return [read(), value, value];
    }
  }(1)
);
```

## prints {"mode":"minify"}: code

```
console.log(function(value){const read=()=>value;try{throw 2}catch(value){return[read(),value,value]}}(1));
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(function(){let a=()=>1;try{throw 2}catch(e){return[a(),e,e]}}());
```

## prints {"mode":"copy"}: code

```
console.log((function (value) {
	const read = () => value;
	try {
		throw 2;
	} catch (value) {
		return [read(), value, value];
	}
})(1));

```
