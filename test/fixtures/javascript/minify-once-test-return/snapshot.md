## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] while[16,21] ([22,23] name[23,28] ([28,29] )[29,30] )[30,31] ;[31,32] function[34,42] name[43,48] ([48,49] )[49,50] {[51,52] name[55,62] .[62,63] name[63,66] ([66,67] string[67,73|68,72]="next" )[73,74] ;[74,75] return[78,84] false[85,90] ;[90,91] }[93,94] }[95,96] )[96,97] ([97,98] )[98,99] ;[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body: ExpressionStatement[0,100]
    expression: CallExpression[0,99]
      callee: FunctionExpression[1,96]
        body: BlockStatement[13,96]
          body[0]: WhileStatement[16,32]
            test: CallExpression[23,30]
              callee: Identifier[23,28] name="again"
            body: EmptyStatement[31,32]
          body[1]: FunctionDeclaration[34,94]
            id: Identifier[43,48] name="again"
            body: BlockStatement[51,94]
              body[0]: ExpressionStatement[55,75]
                expression: CallExpression[55,74]
                  callee: MemberExpression[55,66]
                    object: Identifier[55,62] name="console"
                    property: Identifier[63,66] name="log"
                  arguments: Literal[67,73] value="next" raw="\"next\""
              body[1]: ReturnStatement[78,91]
                argument: Literal[85,90] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    while (again()) ;
    function again() {
      console.log("next");
      return false;
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){while(again());function again(){console.log("next");return false}})();
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
console.log("next");
```

## prints {"mode":"copy"}: code

```
(function () {
	while (again());
	function again() {
		console.log("next");
		return false;
	}
})();

```
