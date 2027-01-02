## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,28] =[29,30] function[31,39] ([40,41] )[41,42] {[43,44] return[45,51] num[52,54] ;[54,55] }[56,57] ;[57,58] function[60,68] name[69,73] ([73,74] )[74,75] {[76,77] return[80,86] name[87,93] ;[93,94] }[96,97] const[99,104] name[105,111] =[112,113] name[114,118] ([118,119] )[119,120] ;[120,121] name[123,130] .[130,131] name[131,134] ([134,135] name[135,141] ([141,142] )[142,143] ,[143,144] name[145,149] ([149,150] )[150,151] ([151,152] )[152,153] )[153,154] ;[154,155] }[156,157] )[157,158] ([158,159] )[159,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body: ExpressionStatement[0,161]
    expression: CallExpression[0,160]
      callee: FunctionExpression[1,157]
        body: BlockStatement[13,157]
          body[0]: VariableDeclaration[16,58] kind="const"
            declarations: VariableDeclarator[22,57]
              id: Identifier[22,28] name="source"
              init: FunctionExpression[31,57]
                body: BlockStatement[43,57]
                  body: ReturnStatement[45,55]
                    argument: Literal[52,54] value=42 raw="42"
          body[1]: FunctionDeclaration[60,97]
            id: Identifier[69,73] name="read"
            body: BlockStatement[76,97]
              body: ReturnStatement[80,94]
                argument: Identifier[87,93] name="source"
          body[2]: VariableDeclaration[99,121] kind="const"
            declarations: VariableDeclarator[105,120]
              id: Identifier[105,111] name="target"
              init: CallExpression[114,120]
                callee: Identifier[114,118] name="read"
          body[3]: ExpressionStatement[123,155]
            expression: CallExpression[123,154]
              callee: MemberExpression[123,134]
                object: Identifier[123,130] name="console"
                property: Identifier[131,134] name="log"
              arguments[0]: CallExpression[135,143]
                callee: Identifier[135,141] name="target"
              arguments[1]: CallExpression[145,153]
                callee: CallExpression[145,151]
                  callee: Identifier[145,149] name="read"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const source = function () {
      return 42;
    };
    function read() {
      return source;
    }
    const target = read();
    console.log(target(), read()());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const source=function(){return 42};function read(){return source}const target=read();console.log(target(),read()())})();
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
!function(){let n=function(){return 42};function r(){return n}console.log(r()(),r()())}();
```

## prints {"mode":"copy"}: code

```
(function () {
	const source = function () { return 42; };
	function read() {
		return source;
	}
	const target = read();
	console.log(target(), read()());
})();

```
