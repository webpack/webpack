## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] export[16,22] var[23,26] name[27,35] =[36,37] num[38,39] ;[39,40] export[41,47] class[48,53] name[54,62] {[63,64] name[66,72] name[73,77] ([77,78] )[78,79] {[80,81] return[84,90] name[91,99] ;[99,100] }[102,103] }[104,105] function[106,114] name[115,119] ([119,120] )[120,121] {[122,123] name[125,130] .[130,131] name[131,135] ([135,136] string[136,144|137,143]="effect" )[144,145] ;[145,146] return[148,154] name[155,163] ;[163,164] }[165,166] name[167,171] ([171,172] )[172,173] ;[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,195] .[195,196] name[196,200] ([200,201] )[201,202] ,[202,203] name[204,209] .[209,210] name[210,214] ([214,215] string[215,218|216,217]="|" )[218,219] )[219,220] ;[220,221] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
  body[1]: ExportNamedDeclaration[16,40]
    declaration: VariableDeclaration[23,40] kind="var"
      declarations: VariableDeclarator[27,39]
        id: Identifier[27,35] name="retained"
        init: Literal[38,39] value=3 raw="3"
  body[2]: ExportNamedDeclaration[41,105]
    declaration: ClassDeclaration[48,105]
      id: Identifier[54,62] name="Exported"
      body: ClassBody[63,105]
        body: MethodDefinition[66,103] static kind="method"
          key: Identifier[73,77] name="read"
          value: FunctionExpression[77,103]
            body: BlockStatement[80,103]
              body: ReturnStatement[84,100]
                argument: Identifier[91,99] name="retained"
  body[3]: FunctionDeclaration[106,166]
    id: Identifier[115,119] name="side"
    body: BlockStatement[122,166]
      body[0]: ExpressionStatement[125,146]
        expression: CallExpression[125,145]
          callee: MemberExpression[125,135]
            object: Identifier[125,130] name="trace"
            property: Identifier[131,135] name="push"
          arguments: Literal[136,144] value="effect" raw="\"effect\""
      body[1]: ReturnStatement[148,164]
        argument: Identifier[155,163] name="retained"
  body[4]: ExpressionStatement[167,174]
    expression: CallExpression[167,173]
      callee: Identifier[167,171] name="side"
  body[5]: ExpressionStatement[175,221]
    expression: CallExpression[175,220]
      callee: MemberExpression[175,186]
        object: Identifier[175,182] name="console"
        property: Identifier[183,186] name="log"
      arguments[0]: CallExpression[187,202]
        callee: MemberExpression[187,200]
          object: Identifier[187,195] name="Exported"
          property: Identifier[196,200] name="read"
      arguments[1]: CallExpression[204,219]
        callee: MemberExpression[204,214]
          object: Identifier[204,209] name="trace"
          property: Identifier[210,214] name="join"
        arguments: Literal[215,218] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var trace = [];
export var retained = 3;
export class Exported {
  static read() {
    return retained;
  }
}
function side() {
  trace.push("effect");
  return retained;
}
side();
console.log(Exported.read(), trace.join("|"));
```

## prints {"mode":"minify"}: code

```
var trace=[];export var retained=3;export class Exported{static read(){return retained}}function side(){trace.push("effect");return retained}side();console.log(Exported.read(),trace.join("|"));
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
var trace=[];export var retained=3;export class Exported{static read(){return retained}}trace.push("effect"),console.log(Exported.read(),trace.join("|"));
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
var e=[];export var retained=3;export class Exported{static read(){return retained}}e.push("effect"),console.log(Exported.read(),e.join("|"));
```

## prints {"mode":"copy"}: code

```
var trace = [];
export var retained = 3;
export class Exported {
	static read() {
		return retained;
	}
}
function side() {
	trace.push("effect");
	return retained;
}
side();
console.log(Exported.read(), trace.join("|"));

```
