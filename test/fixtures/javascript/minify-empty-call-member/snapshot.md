## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] try[19,22] {[23,24] return[27,33] ([34,35] function[35,43] ([44,45] name[45,52] )[52,53] {[54,55] }[55,56] )[56,57] ([57,58] )[58,59] .[59,60] name[60,65] ;[65,66] }[68,69] catch[70,75] ([76,77] name[77,82] )[82,83] {[84,85] return[88,94] name[95,100] .[100,101] name[101,105] ;[105,106] }[108,109] }[110,111] name[112,119] .[119,120] name[120,123] ([123,124] name[124,128] ([128,129] )[129,130] )[130,131] ;[131,132] end=133
```

## parses: tree

```
Program[0,133] sourceType="module"
  body[0]: FunctionDeclaration[0,111]
    id: Identifier[9,13] name="rect"
    body: BlockStatement[16,111]
      body: TryStatement[19,109]
        block: BlockStatement[23,69]
          body: ReturnStatement[27,66]
            argument: MemberExpression[34,65]
              object: CallExpression[34,59]
                callee: FunctionExpression[35,56]
                  params: Identifier[45,52] name="element"
                  body: BlockStatement[54,56]
              property: Identifier[60,65] name="width"
        handler: CatchClause[70,109]
          param: Identifier[77,82] name="error"
          body: BlockStatement[84,109]
            body: ReturnStatement[88,106]
              argument: MemberExpression[95,105]
                object: Identifier[95,100] name="error"
                property: Identifier[101,105] name="name"
  body[1]: ExpressionStatement[112,132]
    expression: CallExpression[112,131]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments: CallExpression[124,130]
        callee: Identifier[124,128] name="rect"
```

## prints {"mode":"beautify"}: code

```
function rect() {
  try {
    return function (element) {}().width;
  } catch (error) {
    return error.name;
  }
}
console.log(rect());
```

## prints {"mode":"minify"}: code

```
function rect(){try{return function(element){}().width}catch(error){return error.name}}console.log(rect());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function rect(){try{return(void 0).width}catch(error){return error.name}}console.log(rect());
```

## prints {"mode":"copy"}: code

```
function rect() {
	try {
		return (function (element) {})().width;
	} catch (error) {
		return error.name;
	}
}
console.log(rect());

```
