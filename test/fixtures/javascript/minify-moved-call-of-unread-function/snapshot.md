## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[16,19] name[20,23] =[24,25] [[26,27] ][27,28] ;[28,29] function[31,39] name[40,49] ([49,50] )[50,51] {[52,53] name[56,59] .[59,60] name[60,64] ([64,65] string[65,76|66,75]="something" )[76,77] ;[77,78] return[81,87] string[88,95|89,94]="value" ;[95,96] }[98,99] function[101,109] name[110,120] ([120,121] )[121,122] {[123,124] return[127,133] name[134,143] ([143,144] )[144,145] ;[145,146] }[148,149] function[151,159] name[160,164] ([164,165] )[165,166] {[167,168] return[171,177] string[178,184|179,183]="Test" ;[184,185] }[187,188] const[190,195] name[196,203] =[204,205] name[206,216] ([216,217] name[217,221] )[221,222] ;[222,223] name[225,232] .[232,233] name[233,236] ([236,237] name[237,244] ,[244,245] name[246,249] .[249,250] name[250,254] ([254,255] )[255,256] )[256,257] ;[257,258] }[259,260] )[260,261] ([261,262] )[262,263] ;[263,264] end=265
```

## parses: tree

```
Program[0,265] sourceType="module"
  body: ExpressionStatement[0,264]
    expression: CallExpression[0,263]
      callee: FunctionExpression[1,260]
        body: BlockStatement[13,260]
          body[0]: VariableDeclaration[16,29] kind="var"
            declarations: VariableDeclarator[20,28]
              id: Identifier[20,23] name="log"
              init: ArrayExpression[26,28]
          body[1]: FunctionDeclaration[31,99]
            id: Identifier[40,49] name="something"
            body: BlockStatement[52,99]
              body[0]: ExpressionStatement[56,78]
                expression: CallExpression[56,77]
                  callee: MemberExpression[56,64]
                    object: Identifier[56,59] name="log"
                    property: Identifier[60,64] name="push"
                  arguments: Literal[65,76] value="something" raw="\"something\""
              body[1]: ReturnStatement[81,96]
                argument: Literal[88,95] value="value" raw="\"value\""
          body[2]: FunctionDeclaration[101,149]
            id: Identifier[110,120] name="forwardRef"
            body: BlockStatement[123,149]
              body: ReturnStatement[127,146]
                argument: CallExpression[134,145]
                  callee: Identifier[134,143] name="something"
          body[3]: FunctionDeclaration[151,188]
            id: Identifier[160,164] name="Test"
            body: BlockStatement[167,188]
              body: ReturnStatement[171,185]
                argument: Literal[178,184] value="Test" raw="\"Test\""
          body[4]: VariableDeclaration[190,223] kind="const"
            declarations: VariableDeclarator[196,222]
              id: Identifier[196,203] name="wrapped"
              init: CallExpression[206,222]
                callee: Identifier[206,216] name="forwardRef"
                arguments: Identifier[217,221] name="Test"
          body[5]: ExpressionStatement[225,258]
            expression: CallExpression[225,257]
              callee: MemberExpression[225,236]
                object: Identifier[225,232] name="console"
                property: Identifier[233,236] name="log"
              arguments[0]: Identifier[237,244] name="wrapped"
              arguments[1]: CallExpression[246,256]
                callee: MemberExpression[246,254]
                  object: Identifier[246,249] name="log"
                  property: Identifier[250,254] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    var log = [];
    function something() {
      log.push("something");
      return "value";
    }
    function forwardRef() {
      return something();
    }
    function Test() {
      return "Test";
    }
    const wrapped = forwardRef(Test);
    console.log(wrapped, log.join());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var log=[];function something(){log.push("something");return"value"}function forwardRef(){return something()}function Test(){return"Test"}const wrapped=forwardRef(Test);console.log(wrapped,log.join())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){var log=[];let wrapped=(log.push("something"),"value");console.log(wrapped,log.join())})();
```

## prints {"mode":"copy"}: code

```
(function () {
	var log = [];
	function something() {
		log.push("something");
		return "value";
	}
	function forwardRef() {
		return something();
	}
	function Test() {
		return "Test";
	}
	const wrapped = forwardRef(Test);
	console.log(wrapped, log.join());
})();

```
