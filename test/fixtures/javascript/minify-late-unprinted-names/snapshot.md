## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] const[24,29] name[30,34] =[35,36] function[37,45] name[46,51] ([51,52] )[52,53] {[54,55] return[56,62] name[63,68] ;[68,69] }[70,71] ;[71,72] const[74,79] name[80,86] =[87,88] name[89,96] .[96,97] name[97,100] ([100,101] string[101,107|102,106]="keep" ,[107,108] name[109,114] )[114,115] ;[115,116] return[118,124] function[125,133] name[134,138] ([138,139] )[139,140] {[141,142] return[143,149] name[150,155] +/-[156,157] num[158,159] ;[159,160] }[161,162] ;[162,163] }[164,165] name[166,173] .[173,174] name[174,177] ([177,178] name[178,182] ([182,183] num[183,184] )[184,185] ([185,186] )[186,187] ,[187,188] name[189,193] ([193,194] num[194,195] )[195,196] ([196,197] )[197,198] )[198,199] ;[199,200] end=201
```

## parses: tree

```
Program[0,201] sourceType="module"
  body[0]: FunctionDeclaration[0,165]
    id: Identifier[9,13] name="make"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,165]
      body[0]: VariableDeclaration[24,72] kind="const"
        declarations: VariableDeclarator[30,71]
          id: Identifier[30,34] name="dead"
          init: FunctionExpression[37,71]
            id: Identifier[46,51] name="named"
            body: BlockStatement[54,71]
              body: ReturnStatement[56,69]
                argument: Identifier[63,68] name="value"
      body[1]: VariableDeclaration[74,116] kind="const"
        declarations: VariableDeclarator[80,115]
          id: Identifier[80,86] name="effect"
          init: CallExpression[89,115]
            callee: MemberExpression[89,100]
              object: Identifier[89,96] name="console"
              property: Identifier[97,100] name="log"
            arguments[0]: Literal[101,107] value="keep" raw="\"keep\""
            arguments[1]: Identifier[109,114] name="value"
      body[2]: ReturnStatement[118,163]
        argument: FunctionExpression[125,162]
          id: Identifier[134,138] name="live"
          body: BlockStatement[141,162]
            body: ReturnStatement[143,160]
              argument: BinaryExpression[150,159] operator="+"
                left: Identifier[150,155] name="value"
                right: Literal[158,159] value=1 raw="1"
  body[1]: ExpressionStatement[166,200]
    expression: CallExpression[166,199]
      callee: MemberExpression[166,177]
        object: Identifier[166,173] name="console"
        property: Identifier[174,177] name="log"
      arguments[0]: CallExpression[178,187]
        callee: CallExpression[178,185]
          callee: Identifier[178,182] name="make"
          arguments: Literal[183,184] value=2 raw="2"
      arguments[1]: CallExpression[189,198]
        callee: CallExpression[189,196]
          callee: Identifier[189,193] name="make"
          arguments: Literal[194,195] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
function make(value) {
  const dead = function named() {
    return value;
  };
  const effect = console.log("keep", value);
  return function live() {
    return value + 1;
  };
}
console.log(make(2)(), make(4)());
```

## prints {"mode":"minify"}: code

```
function make(value){const dead=function named(){return value};const effect=console.log("keep",value);return function live(){return value+1}}console.log(make(2)(),make(4)());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function make(value){return console.log("keep",value),function(){return value+1}}console.log(make(2)(),make(4)());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
function make(e){return console.log("keep",e),function(){return e+1}}console.log(make(2)(),make(4)());
```

## prints {"mode":"copy"}: code

```
function make(value) {
	const dead = function named() { return value; };
	const effect = console.log("keep", value);
	return function live() { return value + 1; };
}
console.log(make(2)(), make(4)());

```
