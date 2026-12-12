## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,23] =[24,25] num[26,27] ;[27,28] var[29,32] name[33,40] =[41,42] {[43,44] name[46,49] name[50,51] ([51,52] )[52,53] {[54,55] name[58,61] .[61,62] name[62,66] ([66,67] string[67,83|68,82]="literal getter" )[83,84] ;[84,85] }[87,88] }[89,90] ;[90,91] name[92,99] ?.[99,101] name[101,102] ;[102,103] ([104,105] name[105,110] ++/--[110,112] ,[112,113] {[114,115] }[115,116] )[116,117] ?.[117,119] name[119,120] ;[120,121] function[122,130] name[131,135] ([135,136] )[136,137] {[138,139] name[141,144] .[144,145] name[145,149] ([149,150] string[150,156|151,155]="make" )[156,157] ;[157,158] return[160,166] {[167,168] name[169,170] :[170,171] {[172,173] }[173,174] }[175,176] ;[176,177] }[178,179] name[180,184] ([184,185] )[185,186] ?.[186,188] name[188,189] ?.[189,191] name[191,192] ;[192,193] name[194,201] .[201,202] name[202,205] ([205,206] name[206,209] .[209,210] name[210,214] ([214,215] )[215,216] ,[216,217] name[218,223] )[223,224] ;[224,225] end=226
```

## parses: tree

```
Program[0,226] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,28] kind="var"
    declarations: VariableDeclarator[18,27]
      id: Identifier[18,23] name="count"
      init: Literal[26,27] value=0 raw="0"
  body[2]: VariableDeclaration[29,91] kind="var"
    declarations: VariableDeclarator[33,90]
      id: Identifier[33,40] name="literal"
      init: ObjectExpression[43,90]
        properties: Property[46,88] kind="get"
          key: Identifier[50,51] name="b"
          value: FunctionExpression[51,88]
            body: BlockStatement[54,88]
              body: ExpressionStatement[58,85]
                expression: CallExpression[58,84]
                  callee: MemberExpression[58,66]
                    object: Identifier[58,61] name="log"
                    property: Identifier[62,66] name="push"
                  arguments: Literal[67,83] value="literal getter" raw="\"literal getter\""
  body[3]: ExpressionStatement[92,103]
    expression: ChainExpression[92,102]
      expression: MemberExpression[92,102] optional
        object: Identifier[92,99] name="literal"
        property: Identifier[101,102] name="b"
  body[4]: ExpressionStatement[104,121]
    expression: ChainExpression[104,120]
      expression: MemberExpression[104,120] optional
        object: SequenceExpression[105,116]
          expressions[0]: UpdateExpression[105,112] operator="++"
            argument: Identifier[105,110] name="count"
          expressions[1]: ObjectExpression[114,116]
        property: Identifier[119,120] name="d"
  body[5]: FunctionDeclaration[122,179]
    id: Identifier[131,135] name="make"
    body: BlockStatement[138,179]
      body[0]: ExpressionStatement[141,158]
        expression: CallExpression[141,157]
          callee: MemberExpression[141,149]
            object: Identifier[141,144] name="log"
            property: Identifier[145,149] name="push"
          arguments: Literal[150,156] value="make" raw="\"make\""
      body[1]: ReturnStatement[160,177]
        argument: ObjectExpression[167,176]
          properties: Property[169,174] kind="init"
            key: Identifier[169,170] name="a"
            value: ObjectExpression[172,174]
  body[6]: ExpressionStatement[180,193]
    expression: ChainExpression[180,192]
      expression: MemberExpression[180,192] optional
        object: MemberExpression[180,189] optional
          object: CallExpression[180,186]
            callee: Identifier[180,184] name="make"
          property: Identifier[188,189] name="a"
        property: Identifier[191,192] name="b"
  body[7]: ExpressionStatement[194,225]
    expression: CallExpression[194,224]
      callee: MemberExpression[194,205]
        object: Identifier[194,201] name="console"
        property: Identifier[202,205] name="log"
      arguments[0]: CallExpression[206,216]
        callee: MemberExpression[206,214]
          object: Identifier[206,209] name="log"
          property: Identifier[210,214] name="join"
      arguments[1]: Identifier[218,223] name="count"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var count = 0;
var literal =
  {
    get b() {
      log.push("literal getter");
    }
  };
literal?.b;
(count++, {})?.d;
function make() {
  log.push("make");
  return { a: {} };
}
make()?.a?.b;
console.log(log.join(), count);
```

## prints {"mode":"minify"}: code

```
var log=[];var count=0;var literal={get b(){log.push("literal getter")}};literal?.b;(count++,{})?.d;function make(){log.push("make");return{a:{}}}make()?.a?.b;console.log(log.join(),count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var log=[],count=0;({get b(){log.push("literal getter")}}).b;(count++,{}).d,(log.push("make"),{a:{}})?.a,console.log(log.join(),count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true}: code

```
var log=[],count=0;({get b(){log.push("literal getter")}}).b;(count++,{}).d,(log.push("make"),{a:{}})?.a,console.log(log.join(),count);
```

## prints {"mode":"copy"}: code

```
var log = [];
var count = 0;
var literal = {
	get b() {
		log.push("literal getter");
	}
};
literal?.b;
(count++, {})?.d;
function make() {
	log.push("make");
	return { a: {} };
}
make()?.a?.b;
console.log(log.join(), count);

```
