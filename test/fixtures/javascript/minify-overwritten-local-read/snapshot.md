## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,29] =[30,31] false[32,37] ;[37,38] function[40,48] name[49,53] ([53,54] )[54,55] {[56,57] return[60,66] name[67,72] ?[73,74] string[75,79|76,78]="ok" :[80,81] string[82,88|83,87]="fail" ;[88,89] }[91,92] var[94,97] name[98,103] =[104,105] name[106,110] .[110,111] name[111,120] ([120,121] [[121,122] name[122,126] ([126,127] )[127,128] ,[128,129] name[130,135] ][135,136] )[136,137] ;[137,138] name[140,147] .[147,148] name[148,151] ([151,152] name[152,157] )[157,158] ;[158,159] }[160,161] name[162,167] ([167,168] )[168,169] ;[169,170] name[171,176] ([176,177] )[177,178] ;[178,179] end=180
```

## parses: tree

```
Program[0,180] sourceType="module"
  body[0]: FunctionDeclaration[0,161]
    id: Identifier[9,14] name="outer"
    body: BlockStatement[17,161]
      body[0]: VariableDeclaration[20,38] kind="var"
        declarations: VariableDeclarator[24,37]
          id: Identifier[24,29] name="value"
          init: Literal[32,37] value=false raw="false"
      body[1]: FunctionDeclaration[40,92]
        id: Identifier[49,53] name="read"
        body: BlockStatement[56,92]
          body: ReturnStatement[60,89]
            argument: ConditionalExpression[67,88]
              test: Identifier[67,72] name="value"
              consequent: Literal[75,79] value="ok" raw="\"ok\""
              alternate: Literal[82,88] value="fail" raw="\"fail\""
      body[2]: VariableDeclaration[94,138] kind="var"
        declarations: VariableDeclarator[98,137]
          id: Identifier[98,103] name="value"
          init: CallExpression[106,137]
            callee: MemberExpression[106,120]
              object: Identifier[106,110] name="JSON"
              property: Identifier[111,120] name="stringify"
            arguments: ArrayExpression[121,136]
              elements[0]: CallExpression[122,128]
                callee: Identifier[122,126] name="read"
              elements[1]: Identifier[130,135] name="value"
      body[3]: ExpressionStatement[140,159]
        expression: CallExpression[140,158]
          callee: MemberExpression[140,151]
            object: Identifier[140,147] name="console"
            property: Identifier[148,151] name="log"
          arguments: Identifier[152,157] name="value"
  body[1]: ExpressionStatement[162,170]
    expression: CallExpression[162,169]
      callee: Identifier[162,167] name="outer"
  body[2]: ExpressionStatement[171,179]
    expression: CallExpression[171,178]
      callee: Identifier[171,176] name="outer"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  var value = false;
  function read() {
    return value ? "ok" : "fail";
  }
  var value = JSON.stringify([read(), value]);
  console.log(value);
}
outer();
outer();
```

## prints {"mode":"minify"}: code

```
function outer(){var value=false;function read(){return value?"ok":"fail"}var value=JSON.stringify([read(),value]);console.log(value)}outer();outer();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function outer(){var value=!1;value=JSON.stringify([value?"ok":"fail",value]),console.log(value)}outer();outer();
```

## prints {"mode":"copy"}: code

```
function outer() {
	var value = false;
	function read() {
		return value ? "ok" : "fail";
	}
	var value = JSON.stringify([read(), value]);
	console.log(value);
}
outer();
outer();

```
