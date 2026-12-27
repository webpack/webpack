## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,28] =[29,30] name[31,35] ([35,36] )[36,37] ;[37,38] name[40,47] .[47,48] name[48,51] ([51,52] name[52,58] )[58,59] ;[59,60] function[62,70] name[71,75] ([75,76] )[76,77] {[78,79] name[82,89] .[89,90] name[90,93] ([93,94] string[94,100|95,99]="load" )[100,101] ;[101,102] return[105,111] num[112,113] ;[113,114] }[116,117] }[118,119] )[119,120] ([120,121] )[121,122] ;[122,123] end=124
```

## parses: tree

```
Program[0,124] sourceType="module"
  body: ExpressionStatement[0,123]
    expression: CallExpression[0,122]
      callee: FunctionExpression[1,119]
        body: BlockStatement[13,119]
          body[0]: VariableDeclaration[16,38] kind="const"
            declarations: VariableDeclarator[22,37]
              id: Identifier[22,28] name="result"
              init: CallExpression[31,37]
                callee: Identifier[31,35] name="load"
          body[1]: ExpressionStatement[40,60]
            expression: CallExpression[40,59]
              callee: MemberExpression[40,51]
                object: Identifier[40,47] name="console"
                property: Identifier[48,51] name="log"
              arguments: Identifier[52,58] name="result"
          body[2]: FunctionDeclaration[62,117]
            id: Identifier[71,75] name="load"
            body: BlockStatement[78,117]
              body[0]: ExpressionStatement[82,102]
                expression: CallExpression[82,101]
                  callee: MemberExpression[82,93]
                    object: Identifier[82,89] name="console"
                    property: Identifier[90,93] name="log"
                  arguments: Literal[94,100] value="load" raw="\"load\""
              body[1]: ReturnStatement[105,114]
                argument: Literal[112,113] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const result = load();
    console.log(result);
    function load() {
      console.log("load");
      return 1;
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const result=load();console.log(result);function load(){console.log("load");return 1}})();
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
console.log("load"),console.log(1);
```

## prints {"mode":"copy"}: code

```
(function () {
	const result = load();
	console.log(result);
	function load() {
		console.log("load");
		return 1;
	}
})();

```
