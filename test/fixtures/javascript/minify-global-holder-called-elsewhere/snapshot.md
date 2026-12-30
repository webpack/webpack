## tokenizes: tokens

```
{[0,1] const[3,8] name[9,10] =[11,12] function[13,21] ([22,23] )[23,24] {[25,26] }[26,27] ;[27,28] function[30,38] name[39,40] ([40,41] )[41,42] {[43,44] return[47,53] name[54,55] ;[55,56] }[58,59] var[61,64] name[65,70] =[71,72] name[73,74] ([74,75] )[75,76] ;[76,77] name[79,86] .[86,87] name[87,90] ([90,91] name[91,96] ==/!=/===/!==[97,100] this[101,105] .[105,106] name[106,107] ([107,108] )[108,109] )[109,110] ;[110,111] }[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body: BlockStatement[0,113]
    body[0]: VariableDeclaration[3,28] kind="const"
      declarations: VariableDeclarator[9,27]
        id: Identifier[9,10] name="f"
        init: FunctionExpression[13,27]
          body: BlockStatement[25,27]
    body[1]: FunctionDeclaration[30,59]
      id: Identifier[39,40] name="G"
      body: BlockStatement[43,59]
        body: ReturnStatement[47,56]
          argument: Identifier[54,55] name="f"
    body[2]: VariableDeclaration[61,77] kind="var"
      declarations: VariableDeclarator[65,76]
        id: Identifier[65,70] name="first"
        init: CallExpression[73,76]
          callee: Identifier[73,74] name="G"
    body[3]: ExpressionStatement[79,111]
      expression: CallExpression[79,110]
        callee: MemberExpression[79,90]
          object: Identifier[79,86] name="console"
          property: Identifier[87,90] name="log"
        arguments: BinaryExpression[91,109] operator="==="
          left: Identifier[91,96] name="first"
          right: CallExpression[101,109]
            callee: MemberExpression[101,107]
              object: ThisExpression[101,105]
              property: Identifier[106,107] name="G"
```

## prints {"mode":"beautify"}: code

```
{
  const f = function () {};
  function G() {
    return f;
  }
  var first = G();
  console.log(first === this.G());
}
```

## prints {"mode":"minify"}: code

```
{const f=function(){};function G(){return f}var first=G();console.log(first===this.G())}
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":false}: code

```
{let f=function(){};function G(){return f}var first=G();console.log(first===this.G())}
```

## prints {"mode":"minify","sourceType":"script","compress":{}}: code

```
{let n=function(){};function G(){return n}var first=G();console.log(first===this.G())}
```

## prints {"mode":"copy"}: code

```
{
	const f = function () {};
	function G() {
		return f;
	}
	var first = G();
	console.log(first === this.G());
}

```
